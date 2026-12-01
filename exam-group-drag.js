(function () {
  function attachExamGroupDrag(container, options) {
    if (!container || !options || typeof options.onReorder !== "function") return;

    var dragState = null;

    function clearIndicators() {
      var groups = container.querySelectorAll(".exam-group");
      for (var i = 0; i < groups.length; i++) {
        groups[i].classList.remove("is-dragging", "drop-before", "drop-after");
      }
    }

    function cancelDrag() {
      if (!dragState) return;
      clearIndicators();
      dragState = null;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("keydown", onEscapeKey);
    }

    function findDropTarget(clientY) {
      var groups = container.querySelectorAll(".exam-group[data-group-id]");
      var best = null;
      for (var i = 0; i < groups.length; i++) {
        var el = groups[i];
        if (el.dataset.groupId === dragState.sourceId) continue;
        var header = el.querySelector(".exam-group-header") || el;
        var rect = header.getBoundingClientRect();
        if (clientY < rect.bottom + 12) {
          var mid = rect.top + rect.height / 2;
          best = {
            targetId: el.dataset.groupId,
            el: el,
            position: clientY < mid ? "before" : "after"
          };
          break;
        }
        best = {
          targetId: el.dataset.groupId,
          el: el,
          position: "after"
        };
      }
      return best;
    }

    function onPointerMove(ev) {
      if (!dragState || ev.pointerId !== dragState.pointerId) return;
      var dy = Math.abs(ev.clientY - dragState.startY);
      var dx = Math.abs(ev.clientX - dragState.startX);
      if (!dragState.active && Math.hypot(dx, dy) > 5) {
        dragState.active = true;
        dragState.sourceEl.classList.add("is-dragging");
      }
      if (!dragState.active) return;

      ev.preventDefault();
      var groups = container.querySelectorAll(".exam-group");
      for (var i = 0; i < groups.length; i++) {
        groups[i].classList.remove("drop-before", "drop-after");
      }

      var drop = findDropTarget(ev.clientY);
      dragState.drop = drop;
      if (drop) {
        drop.el.classList.add(drop.position === "before" ? "drop-before" : "drop-after");
      }
    }

    function onPointerUp(ev) {
      if (!dragState || ev.pointerId !== dragState.pointerId) return;
      var active = dragState.active;
      var sourceId = dragState.sourceId;
      var drop = dragState.drop;
      cancelDrag();
      if (active && drop && drop.targetId && drop.targetId !== sourceId) {
        options.onReorder(sourceId, drop.targetId, drop.position);
      }
    }

    function onPointerCancel(ev) {
      if (!dragState || ev.pointerId !== dragState.pointerId) return;
      cancelDrag();
    }

    function onEscapeKey(ev) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        cancelDrag();
      }
    }

    container.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      var handle = ev.target.closest(".drag-handle");
      var header = ev.target.closest(".exam-group-header");
      if (!header) return;

      // Touch drags only via handle; mouse drags via handle or non-button header area
      if (ev.pointerType !== "mouse" && !handle) return;
      if (!handle && ev.target.closest("button, a, input")) return;

      var groupEl = header.closest(".exam-group[data-group-id]");
      if (!groupEl) return;

      dragState = {
        pointerId: ev.pointerId,
        sourceId: groupEl.dataset.groupId,
        sourceEl: groupEl,
        startX: ev.clientX,
        startY: ev.clientY,
        active: false,
        drop: null
      };

      window.addEventListener("pointermove", onPointerMove, { passive: false });
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerCancel);
      window.addEventListener("keydown", onEscapeKey);
    });

    container.addEventListener("keydown", function (ev) {
      var handle = ev.target.closest(".drag-handle");
      if (!handle) return;
      if (ev.key !== "ArrowUp" && ev.key !== "ArrowDown") return;
      ev.preventDefault();

      var groupEl = handle.closest(".exam-group[data-group-id]");
      if (!groupEl) return;
      var visibleGroups = Array.prototype.slice.call(
        container.querySelectorAll(".exam-group[data-group-id]")
      );
      var idx = visibleGroups.indexOf(groupEl);
      if (idx === -1) return;

      var targetIdx = ev.key === "ArrowUp" ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= visibleGroups.length) return;

      var sourceId = groupEl.dataset.groupId;
      var targetId = visibleGroups[targetIdx].dataset.groupId;
      var pos = ev.key === "ArrowUp" ? "before" : "after";
      options.onReorder(sourceId, targetId, pos, { refocusHandleId: sourceId });
    });
  }

  window.ITExamGroupDrag = {
    attach: attachExamGroupDrag
  };
})();
