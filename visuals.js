(function () {
  var SIZE = 48;

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  var ICON_DRAWERS = {
    brand: function (ctx) {
      drawRoundedRect(ctx, 8, 6, 32, 36, 5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(16, 6);
      ctx.lineTo(16, 42);
      ctx.moveTo(22, 16);
      ctx.lineTo(33, 16);
      ctx.moveTo(22, 24);
      ctx.lineTo(33, 24);
      ctx.moveTo(22, 32);
      ctx.lineTo(29, 32);
      ctx.stroke();
    },
    home: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(7, 23);
      ctx.lineTo(24, 8);
      ctx.lineTo(41, 23);
      ctx.moveTo(12, 20);
      ctx.lineTo(12, 40);
      ctx.lineTo(36, 40);
      ctx.lineTo(36, 20);
      ctx.moveTo(20, 40);
      ctx.lineTo(20, 29);
      ctx.lineTo(28, 29);
      ctx.lineTo(28, 40);
      ctx.stroke();
    },
    study: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(5, 18);
      ctx.lineTo(24, 9);
      ctx.lineTo(43, 18);
      ctx.lineTo(24, 27);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(13, 22);
      ctx.lineTo(13, 34);
      ctx.quadraticCurveTo(24, 41, 35, 34);
      ctx.lineTo(35, 22);
      ctx.moveTo(41, 19);
      ctx.lineTo(41, 33);
      ctx.stroke();
    },
    catalog: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(16, 13);
      ctx.lineTo(40, 13);
      ctx.moveTo(16, 24);
      ctx.lineTo(40, 24);
      ctx.moveTo(16, 35);
      ctx.lineTo(40, 35);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(9, 13, 2.5, 0, Math.PI * 2);
      ctx.arc(9, 24, 2.5, 0, Math.PI * 2);
      ctx.arc(9, 35, 2.5, 0, Math.PI * 2);
      ctx.fill();
    },
    exams: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 19, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, 29);
      ctx.lineTo(15, 42);
      ctx.lineTo(24, 37);
      ctx.lineTo(33, 42);
      ctx.lineTo(30, 29);
      ctx.stroke();
    },
    bookmark: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(12, 8);
      ctx.lineTo(36, 8);
      ctx.lineTo(36, 41);
      ctx.lineTo(24, 32);
      ctx.lineTo(12, 41);
      ctx.closePath();
      ctx.stroke();
    },
    "bookmark-filled": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(12, 8);
      ctx.lineTo(36, 8);
      ctx.lineTo(36, 41);
      ctx.lineTo(24, 32);
      ctx.lineTo(12, 41);
      ctx.closePath();
      ctx.fill();
    },
    check: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(9, 25);
      ctx.lineTo(19, 35);
      ctx.lineTo(39, 13);
      ctx.stroke();
    },
    "check-circle": function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 24, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(16, 24);
      ctx.lineTo(22, 30);
      ctx.lineTo(33, 18);
      ctx.stroke();
    },
    search: function (ctx) {
      ctx.beginPath();
      ctx.arc(21, 21, 12, 0, Math.PI * 2);
      ctx.moveTo(30, 30);
      ctx.lineTo(41, 41);
      ctx.stroke();
    },
    menu: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(8, 13);
      ctx.lineTo(40, 13);
      ctx.moveTo(8, 24);
      ctx.lineTo(40, 24);
      ctx.moveTo(8, 35);
      ctx.lineTo(40, 35);
      ctx.stroke();
    },
    close: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(11, 11);
      ctx.lineTo(37, 37);
      ctx.moveTo(37, 11);
      ctx.lineTo(11, 37);
      ctx.stroke();
    },
    "eye-off": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(7, 24);
      ctx.quadraticCurveTo(24, 9, 41, 24);
      ctx.quadraticCurveTo(24, 39, 7, 24);
      ctx.moveTo(9, 9);
      ctx.lineTo(39, 39);
      ctx.stroke();
    },
    "chevron-down": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(11, 18);
      ctx.lineTo(24, 31);
      ctx.lineTo(37, 18);
      ctx.stroke();
    },
    "chevron-right": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(18, 11);
      ctx.lineTo(31, 24);
      ctx.lineTo(18, 37);
      ctx.stroke();
    },
    drag: function (ctx) {
      var cols = [18, 30];
      var rows = [12, 24, 36];
      for (var r = 0; r < rows.length; r++) {
        for (var c = 0; c < cols.length; c++) {
          ctx.beginPath();
          ctx.arc(cols[c], rows[r], 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    diagram: function (ctx) {
      drawRoundedRect(ctx, 6, 8, 14, 10, 2);
      ctx.stroke();
      drawRoundedRect(ctx, 28, 30, 14, 10, 2);
      ctx.stroke();
      drawRoundedRect(ctx, 28, 8, 14, 10, 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(20, 13);
      ctx.lineTo(28, 13);
      ctx.moveTo(13, 18);
      ctx.lineTo(13, 35);
      ctx.lineTo(28, 35);
      ctx.stroke();
    },
    code: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(16, 14);
      ctx.lineTo(7, 24);
      ctx.lineTo(16, 34);
      ctx.moveTo(32, 14);
      ctx.lineTo(41, 24);
      ctx.lineTo(32, 34);
      ctx.moveTo(27, 10);
      ctx.lineTo(21, 38);
      ctx.stroke();
    },
    external: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(27, 9);
      ctx.lineTo(39, 9);
      ctx.lineTo(39, 21);
      ctx.moveTo(39, 9);
      ctx.lineTo(21, 27);
      ctx.moveTo(21, 13);
      ctx.lineTo(10, 13);
      ctx.lineTo(10, 38);
      ctx.lineTo(35, 38);
      ctx.lineTo(35, 27);
      ctx.stroke();
    },
    copy: function (ctx) {
      drawRoundedRect(ctx, 16, 15, 22, 25, 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(16, 33);
      ctx.lineTo(12, 33);
      ctx.lineTo(12, 9);
      ctx.lineTo(31, 9);
      ctx.lineTo(31, 15);
      ctx.stroke();
    },
    reset: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 24, 14, 0.4, Math.PI * 1.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(31, 8);
      ctx.lineTo(37, 14);
      ctx.lineTo(29, 17);
      ctx.stroke();
    },
    filter: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(7, 14);
      ctx.lineTo(41, 14);
      ctx.moveTo(7, 34);
      ctx.lineTo(41, 34);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(17, 14, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#000000";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(31, 34, 5, 0, Math.PI * 2);
      ctx.fill();
    },
    globe: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 24, 16, 0, Math.PI * 2);
      ctx.moveTo(8, 24);
      ctx.lineTo(40, 24);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(24, 24, 7, 16, 0, 0, Math.PI * 2);
      ctx.stroke();
    },
    play: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(15, 9);
      ctx.lineTo(38, 24);
      ctx.lineTo(15, 39);
      ctx.closePath();
      ctx.fill();
    },
    translate: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(8, 13);
      ctx.lineTo(26, 13);
      ctx.moveTo(17, 8);
      ctx.lineTo(17, 13);
      ctx.moveTo(23, 13);
      ctx.quadraticCurveTo(21, 25, 10, 31);
      ctx.moveTo(13, 19);
      ctx.quadraticCurveTo(17, 25, 24, 29);
      ctx.moveTo(26, 39);
      ctx.lineTo(33, 21);
      ctx.lineTo(40, 39);
      ctx.moveTo(28.5, 33);
      ctx.lineTo(37.5, 33);
      ctx.stroke();
    },
    warning: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(24, 7);
      ctx.lineTo(42, 39);
      ctx.lineTo(6, 39);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(24, 19);
      ctx.lineTo(24, 28);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(24, 34, 2, 0, Math.PI * 2);
      ctx.fill();
    },
    info: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 24, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(24, 22);
      ctx.lineTo(24, 34);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(24, 15, 2, 0, Math.PI * 2);
      ctx.fill();
    },
    "arrow-left": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(38, 24);
      ctx.lineTo(11, 24);
      ctx.moveTo(21, 13);
      ctx.lineTo(10, 24);
      ctx.lineTo(21, 35);
      ctx.stroke();
    },
    "arrow-right": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(10, 24);
      ctx.lineTo(37, 24);
      ctx.moveTo(27, 13);
      ctx.lineTo(38, 24);
      ctx.lineTo(27, 35);
      ctx.stroke();
    },
    volume: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(8, 19);
      ctx.lineTo(15, 19);
      ctx.lineTo(25, 11);
      ctx.lineTo(25, 37);
      ctx.lineTo(15, 29);
      ctx.lineTo(8, 29);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(26, 24, 7, -Math.PI * 0.34, Math.PI * 0.34);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(26, 24, 13.5, -Math.PI * 0.36, Math.PI * 0.36);
      ctx.stroke();
    },
    stop: function (ctx) {
      drawRoundedRect(ctx, 13, 13, 22, 22, 4);
      ctx.fill();
    },
    sliders: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(8, 13);
      ctx.lineTo(40, 13);
      ctx.moveTo(8, 24);
      ctx.lineTo(40, 24);
      ctx.moveTo(8, 35);
      ctx.lineTo(40, 35);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(17, 13, 4, 0, Math.PI * 2);
      ctx.arc(31, 24, 4, 0, Math.PI * 2);
      ctx.arc(21, 35, 4, 0, Math.PI * 2);
      ctx.fill();
    },
    video: function (ctx) {
      drawRoundedRect(ctx, 6, 10, 36, 28, 5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(20, 17);
      ctx.lineTo(32, 24);
      ctx.lineTo(20, 31);
      ctx.closePath();
      ctx.fill();
    },
    pause: function (ctx) {
      drawRoundedRect(ctx, 12, 10, 8, 28, 2.5);
      ctx.fill();
      drawRoundedRect(ctx, 28, 10, 8, 28, 2.5);
      ctx.fill();
    },
    "volume-off": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(8, 19);
      ctx.lineTo(15, 19);
      ctx.lineTo(25, 11);
      ctx.lineTo(25, 37);
      ctx.lineTo(15, 29);
      ctx.lineTo(8, 29);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(31, 18);
      ctx.lineTo(41, 30);
      ctx.moveTo(41, 18);
      ctx.lineTo(31, 30);
      ctx.stroke();
    },
    captions: function (ctx) {
      drawRoundedRect(ctx, 6, 11, 36, 26, 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(13, 21);
      ctx.lineTo(25, 21);
      ctx.moveTo(29, 21);
      ctx.lineTo(35, 21);
      ctx.moveTo(13, 28);
      ctx.lineTo(20, 28);
      ctx.moveTo(24, 28);
      ctx.lineTo(35, 28);
      ctx.stroke();
    },
    fullscreen: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(8, 18); ctx.lineTo(8, 8); ctx.lineTo(18, 8);
      ctx.moveTo(30, 8); ctx.lineTo(40, 8); ctx.lineTo(40, 18);
      ctx.moveTo(40, 30); ctx.lineTo(40, 40); ctx.lineTo(30, 40);
      ctx.moveTo(18, 40); ctx.lineTo(8, 40); ctx.lineTo(8, 30);
      ctx.stroke();
    },
    "exit-fullscreen": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(18, 8); ctx.lineTo(18, 18); ctx.lineTo(8, 18);
      ctx.moveTo(30, 8); ctx.lineTo(30, 18); ctx.lineTo(40, 18);
      ctx.moveTo(40, 30); ctx.lineTo(30, 30); ctx.lineTo(30, 40);
      ctx.moveTo(8, 30); ctx.lineTo(18, 30); ctx.lineTo(18, 40);
      ctx.stroke();
    },
    "skip-prev": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(12, 12);
      ctx.lineTo(12, 36);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(36, 12);
      ctx.lineTo(18, 24);
      ctx.lineTo(36, 36);
      ctx.closePath();
      ctx.fill();
    },
    "skip-next": function (ctx) {
      ctx.beginPath();
      ctx.moveTo(36, 12);
      ctx.lineTo(36, 36);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(12, 12);
      ctx.lineTo(30, 24);
      ctx.lineTo(12, 36);
      ctx.closePath();
      ctx.fill();
    },

    // Category icons (18 domains)
    fundamentals: function (ctx) {
      drawRoundedRect(ctx, 13, 13, 22, 22, 3);
      ctx.stroke();
      drawRoundedRect(ctx, 19, 19, 10, 10, 1);
      ctx.fill();
      var p = [18, 24, 30];
      ctx.beginPath();
      for (var i = 0; i < p.length; i++) {
        ctx.moveTo(p[i], 6); ctx.lineTo(p[i], 13);
        ctx.moveTo(p[i], 35); ctx.lineTo(p[i], 42);
        ctx.moveTo(6, p[i]); ctx.lineTo(13, p[i]);
        ctx.moveTo(35, p[i]); ctx.lineTo(42, p[i]);
      }
      ctx.stroke();
    },
    programming: function (ctx) {
      ICON_DRAWERS.code(ctx);
    },
    web: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 24, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(24, 24, 8, 17, 0, 0, Math.PI * 2);
      ctx.moveTo(7, 24);
      ctx.lineTo(41, 24);
      ctx.moveTo(10, 15);
      ctx.lineTo(38, 15);
      ctx.moveTo(10, 33);
      ctx.lineTo(38, 33);
      ctx.stroke();
    },
    backend: function (ctx) {
      drawRoundedRect(ctx, 8, 8, 32, 12, 3);
      ctx.stroke();
      drawRoundedRect(ctx, 8, 28, 32, 12, 3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(15, 14, 2, 0, Math.PI * 2);
      ctx.arc(15, 34, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(22, 14); ctx.lineTo(34, 14);
      ctx.moveTo(22, 34); ctx.lineTo(34, 34);
      ctx.stroke();
    },
    database: function (ctx) {
      ctx.beginPath();
      ctx.ellipse(24, 13, 15, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(9, 13);
      ctx.lineTo(9, 35);
      ctx.ellipse(24, 35, 15, 6, 0, Math.PI, 0, true);
      ctx.lineTo(39, 13);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(24, 24, 15, 5.5, 0, 0, Math.PI);
      ctx.stroke();
    },
    network: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 11, 5, 0, Math.PI * 2);
      ctx.moveTo(16, 37);
      ctx.arc(11, 37, 5, 0, Math.PI * 2);
      ctx.moveTo(42, 37);
      ctx.arc(37, 37, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(24, 16);
      ctx.lineTo(24, 25);
      ctx.moveTo(11, 32);
      ctx.lineTo(11, 25);
      ctx.lineTo(37, 25);
      ctx.lineTo(37, 32);
      ctx.stroke();
    },
    security: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(24, 6);
      ctx.lineTo(39, 12);
      ctx.lineTo(39, 24);
      ctx.quadraticCurveTo(39, 36, 24, 42);
      ctx.quadraticCurveTo(9, 36, 9, 24);
      ctx.lineTo(9, 12);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, 24);
      ctx.lineTo(22, 28);
      ctx.lineTo(31, 18);
      ctx.stroke();
    },
    cloud: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(15, 36);
      ctx.lineTo(35, 36);
      ctx.arc(35, 29, 7, Math.PI / 2, -Math.PI / 2, true);
      ctx.arc(26, 20, 9, 0, Math.PI, true);
      ctx.arc(14, 28, 8, -Math.PI / 2, Math.PI / 2, true);
      ctx.closePath();
      ctx.stroke();
    },
    devops: function (ctx) {
      ctx.beginPath();
      ctx.arc(16, 24, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(32, 24, 8, 0, Math.PI * 2);
      ctx.stroke();
    },
    architecture: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(24, 8);
      ctx.lineTo(41, 17);
      ctx.lineTo(24, 26);
      ctx.lineTo(7, 17);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(7, 25);
      ctx.lineTo(24, 34);
      ctx.lineTo(41, 25);
      ctx.moveTo(7, 33);
      ctx.lineTo(24, 42);
      ctx.lineTo(41, 33);
      ctx.stroke();
    },
    ai: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(24, 6);
      ctx.quadraticCurveTo(25, 23, 42, 24);
      ctx.quadraticCurveTo(25, 25, 24, 42);
      ctx.quadraticCurveTo(23, 25, 6, 24);
      ctx.quadraticCurveTo(23, 23, 24, 6);
      ctx.closePath();
      ctx.stroke();
    },
    data: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(8, 39);
      ctx.lineTo(41, 39);
      ctx.stroke();
      drawRoundedRect(ctx, 11, 24, 6, 15, 1.5);
      ctx.fill();
      drawRoundedRect(ctx, 21, 15, 6, 24, 1.5);
      ctx.fill();
      drawRoundedRect(ctx, 31, 9, 6, 30, 1.5);
      ctx.fill();
    },
    mobile: function (ctx) {
      drawRoundedRect(ctx, 13, 6, 22, 36, 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(24, 36, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(19, 12);
      ctx.lineTo(29, 12);
      ctx.stroke();
    },
    testing: function (ctx) {
      ctx.beginPath();
      ctx.moveTo(18, 8);
      ctx.lineTo(30, 8);
      ctx.moveTo(20, 8);
      ctx.lineTo(20, 19);
      ctx.lineTo(10, 36);
      ctx.quadraticCurveTo(8, 40, 13, 40);
      ctx.lineTo(35, 40);
      ctx.quadraticCurveTo(40, 40, 38, 36);
      ctx.lineTo(28, 19);
      ctx.lineTo(28, 8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(15, 31);
      ctx.lineTo(33, 31);
      ctx.stroke();
    },
    project: function (ctx) {
      drawRoundedRect(ctx, 7, 9, 34, 30, 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, 9); ctx.lineTo(18, 39);
      ctx.moveTo(30, 9); ctx.lineTo(30, 39);
      ctx.moveTo(11, 17); ctx.lineTo(14, 17);
      ctx.moveTo(22, 22); ctx.lineTo(26, 22);
      ctx.moveTo(34, 28); ctx.lineTo(37, 28);
      ctx.stroke();
    },
    emerging: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 24, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(24, 24, 17, 7, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(24, 24, 17, 7, Math.PI / 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(24, 24, 17, 7, -Math.PI / 3, 0, Math.PI * 2);
      ctx.stroke();
    },
    software: function (ctx) {
      drawRoundedRect(ctx, 8, 8, 14, 14, 3);
      ctx.stroke();
      drawRoundedRect(ctx, 26, 8, 14, 14, 3);
      ctx.stroke();
      drawRoundedRect(ctx, 8, 26, 14, 14, 3);
      ctx.stroke();
      drawRoundedRect(ctx, 26, 26, 14, 14, 3);
      ctx.stroke();
    },
    strategy: function (ctx) {
      ctx.beginPath();
      ctx.arc(24, 24, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, 30);
      ctx.lineTo(21, 21);
      ctx.lineTo(30, 18);
      ctx.lineTo(27, 27);
      ctx.closePath();
      ctx.fill();
    }
  };

  function renderIconDataUri(drawFn) {
    var canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    var ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = "#000000";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawFn(ctx);
    return canvas.toDataURL("image/png");
  }

  function injectIconStyles() {
    var rules = [];
    var names = Object.keys(ICON_DRAWERS);
    for (var i = 0; i < names.length; i++) {
      var name = names[i];
      var uri = renderIconDataUri(ICON_DRAWERS[name]);
      if (uri) {
        rules.push('.ui-icon[data-icon="' + name + '"]{--icon-image:url("' + uri + '");}');
      }
    }
    var style = document.createElement("style");
    style.id = "it-zukan-visual-icons";
    style.textContent = rules.join("\n");
    document.head.appendChild(style);
  }

  injectIconStyles();

  window.ITVisuals = {
    iconNames: Object.keys(ICON_DRAWERS)
  };
})();
