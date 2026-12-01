(function () {
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeMermaidLabel(text) {
    return String(text || "").replace(/"/g, "'").replace(/\r?\n/g, " ");
  }

  function buildMermaidSource(diagram) {
    var kind = diagram[0];
    var nodes = Array.isArray(diagram[2]) ? diagram[2] : [];
    var connections = Array.isArray(diagram[3]) ? diagram[3] : [];

    if (kind === "sequence") {
      var lines = ["sequenceDiagram"];
      for (var i = 0; i < nodes.length; i++) {
        lines.push("  participant P" + i + " as " + sanitizeMermaidLabel(nodes[i]));
      }
      for (var j = 0; j < connections.length; j++) {
        var c = connections[j];
        if (!Array.isArray(c) || c.length < 3) continue;
        var from = Number(c[0]);
        var to = Number(c[1]);
        var label = sanitizeMermaidLabel(c[2]);
        var dir = c[3] === "return" ? "-->>" : "->>";
        lines.push("  P" + from + dir + "P" + to + ": " + label);
      }
      return lines.join("\n");
    }

    var flowLines = ["flowchart LR"];
    for (var n = 0; n < nodes.length; n++) {
      flowLines.push('  N' + n + '["' + sanitizeMermaidLabel(nodes[n]) + '"]');
    }
    for (var k = 0; k < nodes.length - 1; k++) {
      var edgeLabel = connections[k] ? sanitizeMermaidLabel(connections[k]) : "";
      if (edgeLabel) {
        flowLines.push('  N' + k + ' -->|"' + edgeLabel + '"| N' + (k + 1));
      } else {
        flowLines.push("  N" + k + " --> N" + (k + 1));
      }
    }
    return flowLines.join("\n");
  }

  function renderSequenceSvg(title, nodes, connections) {
    var colWidth = 178;
    var padX = 28;
    var topY = 20;
    var boxH = 38;
    var boxW = 148;
    var rowStart = 88;
    var rowStep = 50;
    var count = Math.max(nodes.length, 2);
    var width = Math.max(count * colWidth + padX * 2, 460);
    var height = rowStart + Math.max(connections.length, 1) * rowStep + 34;

    var parts = [];
    parts.push(
      '<svg class="diagram-svg" xmlns="http://www.w3.org/2000/svg" width="' + width +
      '" height="' + height + '" viewBox="0 0 ' + width + " " + height +
      '" role="img" aria-label="' + escapeHtml(title) + '">'
    );
    parts.push(
      "<defs>" +
        '<marker id="it-arrow-solid" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
          '<path d="M 0 1 L 10 5 L 0 9 z" fill="#304cca"/>' +
        "</marker>" +
        '<marker id="it-arrow-return" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
          '<path d="M 0 1 L 10 5 L 0 9 z" fill="#52607a"/>' +
        "</marker>" +
      "</defs>"
    );

    var xs = [];
    for (var i = 0; i < nodes.length; i++) {
      var cx = padX + i * colWidth + colWidth / 2;
      xs.push(cx);
      parts.push(
        '<line x1="' + cx + '" y1="' + (topY + boxH) + '" x2="' + cx + '" y2="' + (height - 16) +
        '" stroke="#cbd5e4" stroke-width="1.5" stroke-dasharray="5 4"/>'
      );
      parts.push(
        '<rect x="' + (cx - boxW / 2) + '" y="' + topY + '" width="' + boxW + '" height="' + boxH +
        '" rx="8" fill="#ffffff" stroke="#304cca" stroke-width="1.5"/>'
      );
      parts.push(
        '<text x="' + cx + '" y="' + (topY + 23) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#17213a">' +
        escapeHtml(nodes[i]) + "</text>"
      );
    }

    for (var j = 0; j < connections.length; j++) {
      var c = connections[j];
      if (!Array.isArray(c) || c.length < 3) continue;
      var fromIdx = Math.max(0, Math.min(nodes.length - 1, Number(c[0])));
      var toIdx = Math.max(0, Math.min(nodes.length - 1, Number(c[1])));
      var y = rowStart + j * rowStep;
      var isReturn = c[3] === "return";
      var stroke = isReturn ? "#52607a" : "#304cca";
      var dash = isReturn ? ' stroke-dasharray="6 4"' : "";
      var marker = isReturn ? "url(#it-arrow-return)" : "url(#it-arrow-solid)";
      var label = String(c[2] || "");

      if (fromIdx === toIdx) {
        var x = xs[fromIdx];
        parts.push(
          '<path d="M ' + x + " " + y + " H " + (x + 48) + " V " + (y + 22) + " H " + (x + 4) +
          '" fill="none" stroke="' + stroke + '" stroke-width="1.8"' + dash + ' marker-end="' + marker + '"/>'
        );
        parts.push(
          '<text x="' + (x + 54) + '" y="' + (y + 14) + '" font-size="11.5" font-weight="600" fill="#17213a">' +
          escapeHtml(label) + "</text>"
        );
      } else {
        var x1 = xs[fromIdx];
        var x2 = xs[toIdx];
        var dirSign = x2 > x1 ? 1 : -1;
        var midX = (x1 + x2) / 2;
        parts.push(
          '<line x1="' + (x1 + dirSign * 4) + '" y1="' + y + '" x2="' + (x2 - dirSign * 6) + '" y2="' + y +
          '" stroke="' + stroke + '" stroke-width="1.8"' + dash + ' marker-end="' + marker + '"/>'
        );
        parts.push(
          '<rect x="' + (midX - Math.min(label.length * 4.5 + 16, Math.abs(x2 - x1) * 0.48)) +
          '" y="' + (y - 22) + '" width="' + Math.min(label.length * 9 + 32, Math.abs(x2 - x1) * 0.96) +
          '" height="18" rx="4" fill="#f8fafd"/>'
        );
        parts.push(
          '<text x="' + midX + '" y="' + (y - 9) + '" text-anchor="middle" font-size="11.5" font-weight="600" fill="#17213a">' +
          escapeHtml(label) + "</text>"
        );
      }
    }

    parts.push("</svg>");
    return parts.join("");
  }

  function renderFlowSvg(title, nodes, connections) {
    var boxW = 148;
    var boxH = 54;
    var gap = 74;
    var padX = 22;
    var topY = 34;
    var count = Math.max(nodes.length, 1);
    var width = padX * 2 + count * boxW + Math.max(count - 1, 0) * gap;
    var height = topY + boxH + 34;

    var parts = [];
    parts.push(
      '<svg class="diagram-svg" xmlns="http://www.w3.org/2000/svg" width="' + width +
      '" height="' + height + '" viewBox="0 0 ' + width + " " + height +
      '" role="img" aria-label="' + escapeHtml(title) + '">'
    );
    parts.push(
      "<defs>" +
        '<marker id="it-flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">' +
          '<path d="M 0 1 L 10 5 L 0 9 z" fill="#304cca"/>' +
        "</marker>" +
      "</defs>"
    );

    for (var i = 0; i < nodes.length; i++) {
      var x = padX + i * (boxW + gap);
      var midY = topY + boxH / 2;
      var text = String(nodes[i] || "");
      var fill = i === 0 ? "#eef1fd" : "#ffffff";
      parts.push(
        '<rect x="' + x + '" y="' + topY + '" width="' + boxW + '" height="' + boxH +
        '" rx="10" fill="' + fill + '" stroke="#304cca" stroke-width="1.5"/>'
      );

      // Wrap label cleanly into 1 or 2 lines
      if (text.length > 14) {
        var splitAt = Math.ceil(text.length / 2);
        var spaceIdx = text.indexOf(" ", Math.max(4, splitAt - 4));
        if (spaceIdx > 0 && spaceIdx < text.length - 2) splitAt = spaceIdx;
        var line1 = text.slice(0, splitAt).trim();
        var line2 = text.slice(splitAt).trim();
        parts.push(
          '<text x="' + (x + boxW / 2) + '" y="' + (midY - 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#17213a">' +
          escapeHtml(line1) + "</text>" +
          '<text x="' + (x + boxW / 2) + '" y="' + (midY + 13) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#17213a">' +
          escapeHtml(line2) + "</text>"
        );
      } else {
        parts.push(
          '<text x="' + (x + boxW / 2) + '" y="' + (midY + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#17213a">' +
          escapeHtml(text) + "</text>"
        );
      }

      if (i < nodes.length - 1) {
        var x1 = x + boxW + 4;
        var x2 = x + boxW + gap - 6;
        parts.push(
          '<line x1="' + x1 + '" y1="' + midY + '" x2="' + x2 + '" y2="' + midY +
          '" stroke="#304cca" stroke-width="1.8" marker-end="url(#it-flow-arrow)"/>'
        );
        var connLabel = connections[i] ? String(connections[i]) : "";
        if (connLabel) {
          parts.push(
            '<text x="' + ((x1 + x2) / 2) + '" y="' + (midY - 9) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#4a5772">' +
            escapeHtml(connLabel) + "</text>"
          );
        }
      }
    }

    parts.push("</svg>");
    return parts.join("");
  }

  function renderDiagramHtml(diagram, t) {
    if (!Array.isArray(diagram) || diagram.length < 4) return "";
    var kind = diagram[0];
    var title = String(diagram[1] || "");
    var nodes = Array.isArray(diagram[2]) ? diagram[2] : [];
    var connections = Array.isArray(diagram[3]) ? diagram[3] : [];
    var svg = kind === "sequence"
      ? renderSequenceSvg(title, nodes, connections)
      : renderFlowSvg(title, nodes, connections);
    var mermaid = buildMermaidSource(diagram);

    return (
      '<div class="diagram-box" data-no-swipe="true">' +
        '<div class="diagram-header">' +
          '<span class="diagram-title">' + escapeHtml(title) + "</span>" +
          '<span class="badge badge-neutral">' + (kind === "sequence" ? "Sequence" : "Flow") + "</span>" +
        "</div>" +
        '<div class="diagram-scroll" data-no-swipe="true">' + svg + "</div>" +
        '<details class="diagram-mermaid-details">' +
          '<summary class="diagram-mermaid-summary">' + escapeHtml(t("mermaidToggle")) + "</summary>" +
          '<div class="diagram-mermaid-body">' +
            '<pre class="diagram-mermaid-pre"><code>' + escapeHtml(mermaid) + "</code></pre>" +
            '<button type="button" class="btn btn-sm" data-copy-target="mermaid">' +
              '<span class="ui-icon ui-icon-sm" data-icon="copy" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(t("mermaidCopy")) + "</span>" +
            "</button>" +
          "</div>" +
        "</details>" +
      "</div>"
    );
  }

  window.ITDiagrams = {
    buildMermaidSource: buildMermaidSource,
    renderDiagramHtml: renderDiagramHtml
  };
})();
