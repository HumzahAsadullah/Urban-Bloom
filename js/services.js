/* ==========================================
   URBAN BLOOM - SERVICES PAGE JS (jQuery)
   ========================================== */
$(document).ready(function () {

  // ============================================
  // SIMULATED AI RESULTS
  // ============================================
  var plantResults = [
    { name:'Monstera Deliciosa', health:'Healthy — 96%', disease:'None detected', sun:'Bright indirect light', water:'Once per week', fert:'Balanced NPK monthly', temp:'18–27°C', status:'healthy' },
    { name:'Peace Lily', health:'Mild Stress — 78%', disease:'Slight overwatering', sun:'Low to medium light', water:'When topsoil dry', fert:'Diluted liquid biweekly', temp:'16–24°C', status:'warning' },
    { name:'Snake Plant', health:'Excellent — 99%', disease:'None detected', sun:'Any light (tolerant)', water:'Every 2–3 weeks', fert:'Cactus feed quarterly', temp:'15–30°C', status:'healthy' },
    { name:'Fiddle Leaf Fig', health:'Moderate — 72%', disease:'Possible root rot', sun:'Bright indirect light', water:'When top inch dry', fert:'High nitrogen monthly', temp:'18–25°C', status:'warning' },
    { name:'Pothos (Golden)', health:'Healthy — 94%', disease:'None detected', sun:'Low to bright indirect', water:'Weekly', fert:'All-purpose monthly', temp:'15–29°C', status:'healthy' }
  ];

  var seedResults = [
    { name:'Tomato Seeds', type:'Vegetable — Solanum lycopersicum', soil:'Loamy, well-drained', germ:'85–92%', weather:'Warm (20–30°C)', season:'Spring / Early Summer', harvest:'60–80 days' },
    { name:'Sunflower Seeds', type:'Flower — Helianthus annuus', soil:'Sandy loam, neutral pH', germ:'80–90%', weather:'Warm, full sun', season:'Late Spring', harvest:'70–100 days' },
    { name:'Basil Seeds', type:'Herb — Ocimum basilicum', soil:'Rich, moist, well-drained', germ:'75–85%', weather:'Warm (21–27°C)', season:'Spring', harvest:'50–60 days' },
    { name:'Chili Seeds', type:'Vegetable — Capsicum annuum', soil:'Loamy, slightly acidic', germ:'70–80%', weather:'Hot (25–35°C)', season:'Spring / Summer', harvest:'90–120 days' },
    { name:'Lavender Seeds', type:'Herb — Lavandula', soil:'Sandy, alkaline', germ:'40–60%', weather:'Mediterranean climate', season:'Early Spring', harvest:'90–200 days' }
  ];

  // ============================================
  // PLANT HEALTH CHECKER
  // ============================================
  var plantFile = null;

  // Click upload area → open file picker
  $(document).on('click', '#plantUploadArea', function (e) {
    // Don't re-trigger if clicking on the preview image
    if (plantFile) return;
    $('#plantFileInput').trigger('click');
  });

  // File selected via picker
  $(document).on('change', '#plantFileInput', function () {
    if (this.files && this.files[0]) {
      loadPlantPreview(this.files[0]);
    }
  });

  // Drag & drop
  $(document).on('dragover', '#plantUploadArea', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).addClass('dragover');
  });
  $(document).on('dragleave', '#plantUploadArea', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).removeClass('dragover');
  });
  $(document).on('drop', '#plantUploadArea', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).removeClass('dragover');
    var files = e.originalEvent.dataTransfer.files;
    if (files.length) { loadPlantPreview(files[0]); }
  });

  function loadPlantPreview(file) {
    // Validate file type
    if (!file.type.match('image.*')) {
      showToast('Please upload an image file (JPG, PNG)');
      return;
    }
    plantFile = file;
    var reader = new FileReader();
    reader.onload = function (ev) {
      $('#plantPreviewImg').attr('src', ev.target.result);
      $('#plantPlaceholder').hide();
      $('#plantPreview').show();
      $('#plantActions').show();
      $('#analyzePlant').prop('disabled', false);
    };
    reader.readAsDataURL(file);
  }

  // Remove image
  $(document).on('click', '#plantRemoveImg', function (e) {
    e.preventDefault();
    e.stopPropagation();
    plantFile = null;
    $('#plantPreview').hide();
    $('#plantActions').hide();
    $('#plantPlaceholder').show();
    $('#analyzePlant').prop('disabled', true);
    $('#plantResult').hide();
    $('#plantFileInput').val('');
  });

  // Analyze
  $(document).on('click', '#analyzePlant', function () {
    if (!plantFile) return;
    var $btn = $(this);
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Analyzing...').prop('disabled', true);

    // Scanning animation
    $('#plantUploadArea').css('position', 'relative').append('<div class="scanning-bar"></div>');

    setTimeout(function () {
      $('.scanning-bar').remove();
      var r = plantResults[Math.floor(Math.random() * plantResults.length)];
      $('#plantName').text(r.name);
      $('#plantHealth').text(r.health);
      $('#plantDisease').text(r.disease);
      $('#plantSunlight').text(r.sun);
      $('#plantWater').text(r.water);
      $('#plantFertilizer').text(r.fert);
      $('#plantTemp').text(r.temp);

      var $status = $('#plantResult .result-status');
      $status.removeClass('healthy warning').addClass(r.status);
      if (r.status === 'healthy') {
        $status.html('<i class="fas fa-check-circle"></i>');
      } else {
        $status.html('<i class="fas fa-exclamation-triangle"></i>');
      }

      $('#plantResult').slideDown(400);
      $btn.html('<i class="fas fa-microscope"></i> Analyze Plant').prop('disabled', false);
      showToast('Analysis complete! \uD83D\uDD2C');
    }, 2200);
  });

  // Save flower
  $(document).on('click', '#saveFlower', function () {
    var flower = {
      name: $('#plantName').text(),
      desc: $('#plantHealth').text(),
      water: $('#plantWater').text(),
      sun: $('#plantSunlight').text(),
      img: $('#plantPreviewImg').attr('src')
    };
    var saved = JSON.parse(localStorage.getItem('plantora-saved-flowers') || '[]');
    saved.push(flower);
    localStorage.setItem('plantora-saved-flowers', JSON.stringify(saved));
    showToast('Saved to My Flowers! \uD83C\uDF38');
  });

  // ============================================
  // SEED CHECKER
  // ============================================
  var seedFile = null;

  // Click upload area → open file picker
  $(document).on('click', '#seedUploadArea', function (e) {
    if (seedFile) return;
    $('#seedFileInput').trigger('click');
  });

  // File selected
  $(document).on('change', '#seedFileInput', function () {
    if (this.files && this.files[0]) {
      loadSeedPreview(this.files[0]);
    }
  });

  // Drag & drop
  $(document).on('dragover', '#seedUploadArea', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).addClass('dragover');
  });
  $(document).on('dragleave', '#seedUploadArea', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).removeClass('dragover');
  });
  $(document).on('drop', '#seedUploadArea', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).removeClass('dragover');
    var files = e.originalEvent.dataTransfer.files;
    if (files.length) { loadSeedPreview(files[0]); }
  });

  function loadSeedPreview(file) {
    if (!file.type.match('image.*')) {
      showToast('Please upload an image file (JPG, PNG)');
      return;
    }
    seedFile = file;
    var reader = new FileReader();
    reader.onload = function (ev) {
      $('#seedPreviewImg').attr('src', ev.target.result);
      $('#seedPlaceholder').hide();
      $('#seedPreview').show();
      $('#seedActions').show();
      $('#analyzeSeed').prop('disabled', false);
    };
    reader.readAsDataURL(file);
  }

  // Remove image
  $(document).on('click', '#seedRemoveImg', function (e) {
    e.preventDefault();
    e.stopPropagation();
    seedFile = null;
    $('#seedPreview').hide();
    $('#seedActions').hide();
    $('#seedPlaceholder').show();
    $('#analyzeSeed').prop('disabled', true);
    $('#seedResult').hide();
    $('#seedFileInput').val('');
  });

  // Analyze
  $(document).on('click', '#analyzeSeed', function () {
    if (!seedFile) return;
    var $btn = $(this);
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Analyzing...').prop('disabled', true);
    $('#seedUploadArea').css('position', 'relative').append('<div class="scanning-bar"></div>');

    setTimeout(function () {
      $('.scanning-bar').remove();
      var r = seedResults[Math.floor(Math.random() * seedResults.length)];
      $('#seedName').text(r.name);
      $('#seedType').text(r.type);
      $('#seedSoil').text(r.soil);
      $('#seedGerm').text(r.germ);
      $('#seedWeather').text(r.weather);
      $('#seedSeason').text(r.season);
      $('#seedHarvest').text(r.harvest);
      $('#seedResult').slideDown(400);
      $btn.html('<i class="fas fa-microscope"></i> Analyze Seed').prop('disabled', false);
      showToast('Seed analysis complete! \uD83C\uDF31');
    }, 2000);
  });

  // Save seed
  $(document).on('click', '#saveSeed', function () {
    var seed = {
      name: $('#seedName').text(),
      desc: $('#seedType').text(),
      water: $('#seedWeather').text(),
      sun: $('#seedSeason').text(),
      img: $('#seedPreviewImg').attr('src')
    };
    var saved = JSON.parse(localStorage.getItem('plantora-saved-seeds') || '[]');
    saved.push(seed);
    localStorage.setItem('plantora-saved-seeds', JSON.stringify(saved));
    showToast('Saved to My Seeds! \uD83C\uDF31');
  });

  // ============================================
  // PLANTS FOR DIFFERENT WEATHER
  // ============================================
  var weatherPlants = {
    summer: [
      { name:'Bougainvillea', sun:'Full sun (8h+)', water:'Moderate — weekly', soil:'Well-drained sandy', humidity:'Low–Medium', difficulty:'easy', img:'https://images.pexels.com/photos/12010794/pexels-photo-12010794.jpeg' },
      { name:'Hibiscus', sun:'Full sun (6–8h)', water:'Regular — daily in heat', soil:'Rich, moist loam', humidity:'Medium–High', difficulty:'medium', img:'https://images.pexels.com/photos/31569219/pexels-photo-31569219.jpeg' },
      { name:'Sunflower', sun:'Full sun (6–8h)', water:'Deep weekly watering', soil:'Any well-drained', humidity:'Low', difficulty:'easy', img:'https://images.pexels.com/photos/34880254/pexels-photo-34880254.jpeg' }
    ],
    winter: [
      { name:'Pansy', sun:'Partial to full sun', water:'Moderate — when dry', soil:'Rich, well-drained', humidity:'Medium', difficulty:'easy', img:'https://images.pexels.com/photos/23961436/pexels-photo-23961436.jpeg' },
      { name:'Cyclamen', sun:'Bright indirect light', water:'Bottom watering', soil:'Peaty, acidic', humidity:'Medium–High', difficulty:'medium', img:'https://images.pexels.com/photos/8465214/pexels-photo-8465214.jpeg' },
      { name:'Hellebore', sun:'Partial shade', water:'Moderate — weekly', soil:'Humus-rich clay', humidity:'Medium', difficulty:'easy', img:'https://images.pexels.com/photos/6580045/pexels-photo-6580045.jpeg' }
    ],
    rainy: [
      { name:'Fern (Boston)', sun:'Indirect / filtered', water:'Keep moist always', soil:'Peat-based, acidic', humidity:'High (60%+)', difficulty:'medium', img:'https://images.pexels.com/photos/8704831/pexels-photo-8704831.jpeg' },
      { name:'Impatiens', sun:'Shade to partial sun', water:'Consistent moisture', soil:'Rich, moist loam', humidity:'High', difficulty:'easy', img:'https://images.pexels.com/photos/27745121/pexels-photo-27745121.jpeg' },
      { name:'Caladium', sun:'Shade to partial', water:'Evenly moist', soil:'Rich, well-drained', humidity:'High', difficulty:'medium', img:'https://images.pexels.com/photos/36506749/pexels-photo-36506749.jpeg' }
    ],
    tropical: [
      { name:'Bird of Paradise', sun:'Bright direct (6h+)', water:'Weekly — deep soak', soil:'Rich, well-drained', humidity:'High (50–70%)', difficulty:'medium', img:'https://images.pexels.com/photos/1608471/pexels-photo-1608471.jpeg' },
      { name:'Monstera', sun:'Bright indirect', water:'Weekly', soil:'Aroid mix, chunky', humidity:'Medium–High', difficulty:'easy', img:'https://images.pexels.com/photos/33306642/pexels-photo-33306642.jpeg' },
      { name:'Plumeria', sun:'Full sun (6h+)', water:'Moderate — let dry', soil:'Sandy, well-drained', humidity:'Medium', difficulty:'medium', img:'https://images.pexels.com/photos/34583684/pexels-photo-34583684.jpeg' }
    ],
    desert: [
      { name:'Aloe Vera', sun:'Full sun (6h+)', water:'Every 2–3 weeks', soil:'Sandy, cactus mix', humidity:'Very Low', difficulty:'easy', img:'https://images.pexels.com/photos/7408838/pexels-photo-7408838.jpeg' },
      { name:'Agave', sun:'Full sun — intense', water:'Monthly — drought-proof', soil:'Rocky, sandy', humidity:'Very Low', difficulty:'easy', img:'https://images.pexels.com/photos/18531596/pexels-photo-18531596.jpeg' },
      { name:'Prickly Pear Cactus', sun:'Full sun — all day', water:'Rarely — once a month', soil:'Sandy, gritty', humidity:'Very Low', difficulty:'easy', img:'https://images.pexels.com/photos/33117261/pexels-photo-33117261.jpeg' }
    ]
  };

  function renderWeatherPlants(weather) {
    var plants = weatherPlants[weather] || [];
    var $grid = $('#weatherPlantsGrid');
    $grid.empty();

    $.each(plants, function (_, p) {
      var card = $(
        '<div class="wp-card fade-in">' +
          '<div class="wp-card-img"><img src="' + p.img + '" alt="' + p.name + '"></div>' +
          '<div class="wp-card-body">' +
            '<h4>' + p.name + '</h4>' +
            '<div class="wp-details">' +
              '<div class="wp-detail"><i class="fas fa-sun"></i> <strong>Sunlight:</strong> ' + p.sun + '</div>' +
              '<div class="wp-detail"><i class="fas fa-tint"></i> <strong>Water:</strong> ' + p.water + '</div>' +
              '<div class="wp-detail"><i class="fas fa-mountain"></i> <strong>Soil:</strong> ' + p.soil + '</div>' +
              '<div class="wp-detail"><i class="fas fa-water"></i> <strong>Humidity:</strong> ' + p.humidity + '</div>' +
            '</div>' +
            '<span class="wp-difficulty ' + p.difficulty + '">' + p.difficulty + '</span>' +
          '</div>' +
        '</div>'
      );
      $grid.append(card);
    });

    setTimeout(function () {
      $grid.find('.wp-card.fade-in').each(function (i) {
        var el = $(this);
        setTimeout(function () { el.addClass('visible'); }, i * 120);
      });
    }, 100);
  }

  renderWeatherPlants('summer');

  $(document).on('click', '.weather-tab', function () {
    $('.weather-tab').removeClass('active');
    $(this).addClass('active');
    renderWeatherPlants($(this).data('weather'));
  });

});
