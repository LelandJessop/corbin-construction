/* =====================================================================
   CORBINE & MIKE ASSOCIATES - Projects page map ("Where We've Built")
   One Leaflet map framed to Montana + Idaho together, side by side.
   State outlines come from the local file assets/data/mt-id-states.geojson;
   pins come from assets/data/projects-map.json (sample data for now).
   ===================================================================== */
(function () {
  "use strict";
  var el = document.getElementById("projects-map");
  if (!el || typeof L === "undefined") return;

  var STATES_URL = "assets/data/mt-id-states.geojson";
  var PINS_URL = "assets/data/projects-map.json";
  function narrowScreen() { return el.clientWidth < 600; }
  var coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function getJSON(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(url + " " + r.status);
      return r.json();
    });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Collect outer rings of the two states (as [lat, lng]) for the mask. */
  function outerRings(geo) {
    var rings = [];
    geo.features.forEach(function (f) {
      var g = f.geometry;
      var polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
      polys.forEach(function (poly) {
        rings.push(poly[0].map(function (c) { return [c[1], c[0]]; }));
      });
    });
    return rings;
  }

  Promise.all([getJSON(STATES_URL), getJSON(PINS_URL)]).then(function (res) {
    var states = res[0], data = res[1];

    var map = L.map(el, {
      scrollWheelZoom: false,      // never hijack page scrolling with the wheel
      dragging: !coarse,           // touch devices: one-finger swipe scrolls the page
      zoomControl: false,
      attributionControl: true,
      zoomSnap: 0,                 // fit the two states exactly
      minZoom: 2,
      maxZoom: 11
    });

    L.control.zoom({ position: "topright" }).addTo(map);


    // Clean, light gray basemap: Esri World Light Gray Canvas (free, no API key).
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 16,
      attribution: 'Tiles &copy; <a href="https://www.esri.com/" rel="noopener">Esri</a> &mdash; Esri, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Dim everything outside Montana + Idaho: a world-sized polygon with the
    // two states cut out as holes.
    var world = [[-89, -360], [-89, 360], [89, 360], [89, -360]];
    L.polygon([world].concat(outerRings(states)), {
      stroke: false, fillColor: "#f4f0e9", fillOpacity: 0.9, interactive: false
    }).addTo(map);

    // Highlight the two states (one shared outline drawing).
    var statesLayer = L.geoJSON(states, {
      interactive: false,
      style: { color: "#b87a28", weight: 2, opacity: 1, fillColor: "#ffffff", fillOpacity: 0.22 }
    }).addTo(map);

    // State labels
    var labelAt = { MT: [47.55, -108.55], ID: [44.15, -115.25] };
    states.features.forEach(function (f) {
      var ab = f.properties.abbr;
      if (!labelAt[ab]) return;
      L.marker(labelAt[ab], {
        interactive: false, keyboard: false,
        icon: L.divIcon({ className: "pm-state-label", html: "<span>" + esc(ab) + "</span>", iconSize: [0, 0] })
      }).addTo(map);
    });

    // Pins
    var services = data.services || {};
    (data.projects || []).forEach(function (p) {
      var svc = services[p.service] || { label: p.service, color: "#d9973f" };
      var marker = L.marker([p.lat, p.lng], {
        title: svc.label + " - " + p.town + ", " + p.state,
        riseOnHover: true,
        // Optional small pixel nudge so pins in neighbouring towns don't overlap.
        icon: L.divIcon({
          className: "pm-pin",
          html: '<span class="pm-pin-dot" style="--pin:' + esc(svc.color) +
            (Array.isArray(p.displayOffsetPx) ? ';translate:' + Number(p.displayOffsetPx[0]) + 'px ' + Number(p.displayOffsetPx[1]) + 'px' : '') + '"></span>' +
            (function(){ if(!Array.isArray(p.displayOffsetPx)) return ''; var ox=Number(p.displayOffsetPx[0]), oy=Number(p.displayOffsetPx[1]); var len=Math.sqrt(ox*ox+oy*oy); if(len<6) return ''; var ang=Math.atan2(oy,ox)*180/Math.PI; return '<span class="pm-pin-leader" style="width:' + (len-4) + 'px;transform:rotate(' + ang + 'deg)"></span>'; })(),
          iconSize: [26, 34],
          iconAnchor: narrowScreen() ? [13, 25] : [13, 31],
          popupAnchor: narrowScreen() ? [0, -24] : [0, -30]
        })
      }).addTo(map);
      marker.bindPopup(
        '<div class="pm-pop">' +
          '<span class="pm-pop-type"><i style="background:' + esc(svc.color) + '"></i>' + esc(svc.label) + "</span>" +
          '<strong class="pm-pop-town">' + esc(p.town) + ", " + esc(p.state) + "</strong>" +
          (data.sample ? '<span class="pm-pop-sample">Sample project</span>' : "") +
        "</div>",
        { closeButton: true, autoPanPadding: [24, 24] }
      );
    });

    // Keep popups inside the frame: lift the pan limits while a popup is open,
    // then restore them.
    var lockBounds = null;
    map.on("popupopen", function (e) {
      setTimeout(function () {
        var pop = e.popup.getElement();
        if (!pop) return;
        var pr = pop.getBoundingClientRect(), mr = el.getBoundingClientRect();
        var dx = 0, dy = 0, pad = 12;
        if (pr.top < mr.top + pad) dy = pr.top - mr.top - pad;
        else if (pr.bottom > mr.bottom - pad) dy = pr.bottom - mr.bottom + pad;
        if (pr.left < mr.left + pad) dx = pr.left - mr.left - pad;
        else if (pr.right > mr.right - pad) dx = pr.right - mr.right + pad;
        if (dx || dy) {
          lockBounds = map.options.maxBounds;
          map.setMaxBounds(null);
          map.panBy([dx, dy], { animate: true, duration: 0.3 });
        }
      }, 0);
    });
    map.on("popupclose", function () {
      if (lockBounds) { map.setMaxBounds(lockBounds); lockBounds = null; }
    });

    // Legend
    var legendEl = document.getElementById("projects-map-legend");
    if (legendEl) {
      legendEl.innerHTML = Object.keys(services).map(function (k) {
        return '<li><i style="background:' + esc(services[k].color) + '"></i>' + esc(services[k].label) + "</li>";
      }).join("");
    }

    // Touch devices: two fingers to move the map, one finger scrolls the page.
    var hint = document.getElementById("projects-map-hint");
    if (coarse && hint) {
      var hintTimer;
      el.addEventListener("touchstart", function (e) {
        if (e.touches && e.touches.length === 1) {
          hint.classList.add("is-on");
          clearTimeout(hintTimer);
          hintTimer = setTimeout(function () { hint.classList.remove("is-on"); }, 1600);
        } else {
          hint.classList.remove("is-on");
        }
      }, { passive: true });
    }

    function fit() {
      var narrow = el.clientWidth < 600;
      map.setMaxBounds(null);
      map.setMinZoom(2);
      map.fitBounds(statesLayer.getBounds(), {
        padding: narrow ? [8, 8] : [22, 22],
        animate: false
      });
      var z = map.getZoom();
      map.setMaxBounds(statesLayer.getBounds().pad(narrow ? 0.03 : 0.06));
      map.options.maxBoundsViscosity = 0.8;
      map.setMinZoom(z);
    }
    fit();
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(fit, 150); });

    el.setAttribute("data-map-ready", "true");
    window.__projectsMap = map;
  }).catch(function (err) {
    el.innerHTML = '<p class="pm-error">The map could not be loaded.</p>';
    if (window.console) console.warn(err);
  });
})();
