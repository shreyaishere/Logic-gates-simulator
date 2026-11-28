(function () {
  "use strict";

  function toBit(value) {
    return value === 1 ? 1 : 0;
  }

  function logicAnd(a, b) {
    return toBit(a) === 1 && toBit(b) === 1 ? 1 : 0;
  }

  function logicOr(a, b) {
    return toBit(a) === 1 || toBit(b) === 1 ? 1 : 0;
  }

  function logicNot(a) {
    return toBit(a) === 1 ? 0 : 1;
  }

  function logicNand(a, b) {
    return logicNot(logicAnd(a, b));
  }

  function logicNor(a, b) {
    return logicNot(logicOr(a, b));
  }

  function logicXor(a, b) {
    return toBit(a) !== toBit(b) ? 1 : 0;
  }

  function logicXnor(a, b) {
    return logicNot(logicXor(a, b));
  }

  const GATES_CONFIG = {
    AND: {
      id: "AND",
      name: "AND Gate",
      type: "Basic Logic Gate",
      inputsCount: 2,
      expressionHtml: "Y = A · B",
      explanation: "The AND gate produces HIGH only when both inputs are HIGH.",
      svgCaption: "Standard AND Gate Symbol",
      wireAEndX: 170,
      wireBEndX: 170,
      wireYStartX: 299,
      evaluate: logicAnd,
      buildSymbolSvg: function () {
        return '<path class="gate-body" d="M 170 46 L 235 46 A 64 64 0 0 1 235 174 L 170 174 Z" />';
      },
    },
    OR: {
      id: "OR",
      name: "OR Gate",
      type: "Basic Logic Gate",
      inputsCount: 2,
      expressionHtml: "Y = A + B",
      explanation: "The OR gate produces HIGH when at least one input is HIGH.",
      svgCaption: "Standard OR Gate Symbol",
      wireAEndX: 180,
      wireBEndX: 180,
      wireYStartX: 304,
      evaluate: logicOr,
      buildSymbolSvg: function () {
        return '<path class="gate-body" d="M 170 46 C 226 46 268 62 304 110 C 268 158 226 174 170 174 Q 198 110 170 46 Z" />';
      },
    },
    NOT: {
      id: "NOT",
      name: "NOT Gate",
      type: "Basic Logic Gate (Inverter)",
      inputsCount: 1,
      expressionHtml: 'Y = <span class="overline">A</span>',
      explanation: "The NOT gate reverses the input signal.",
      svgCaption: "Standard NOT Gate Symbol",
      wireAEndX: 176,
      wireBEndX: 176,
      wireYStartX: 307,
      evaluate: logicNot,
      buildSymbolSvg: function () {
        return (
          '<path class="gate-body" d="M 176 54 L 288 110 L 176 166 Z" />' +
          '<circle class="gate-bubble" cx="298" cy="110" r="9" />'
        );
      },
    },
    NAND: {
      id: "NAND",
      name: "NAND Gate",
      type: "Universal Logic Gate",
      inputsCount: 2,
      expressionHtml: 'Y = <span class="overline">A · B</span>',
      explanation: "The NAND gate produces the opposite output of the AND gate.",
      svgCaption: "Standard NAND Gate Symbol",
      wireAEndX: 170,
      wireBEndX: 170,
      wireYStartX: 318,
      evaluate: logicNand,
      buildSymbolSvg: function () {
        return (
          '<path class="gate-body" d="M 170 46 L 235 46 A 64 64 0 0 1 235 174 L 170 174 Z" />' +
          '<circle class="gate-bubble" cx="309" cy="110" r="9" />'
        );
      },
    },
    NOR: {
      id: "NOR",
      name: "NOR Gate",
      type: "Universal Logic Gate",
      inputsCount: 2,
      expressionHtml: 'Y = <span class="overline">A + B</span>',
      explanation: "The NOR gate produces the opposite output of the OR gate.",
      svgCaption: "Standard NOR Gate Symbol",
      wireAEndX: 180,
      wireBEndX: 180,
      wireYStartX: 323,
      evaluate: logicNor,
      buildSymbolSvg: function () {
        return (
          '<path class="gate-body" d="M 170 46 C 226 46 268 62 304 110 C 268 158 226 174 170 174 Q 198 110 170 46 Z" />' +
          '<circle class="gate-bubble" cx="314" cy="110" r="9" />'
        );
      },
    },
    XOR: {
      id: "XOR",
      name: "XOR Gate",
      type: "Derived Logic Gate",
      inputsCount: 2,
      expressionHtml: "Y = A ⊕ B",
      explanation: "The XOR gate produces HIGH when the inputs are different.",
      svgCaption: "Standard XOR Gate Symbol",
      wireAEndX: 168,
      wireBEndX: 168,
      wireYStartX: 310,
      evaluate: logicXor,
      buildSymbolSvg: function () {
        return (
          '<path class="gate-arc-only" d="M 158 46 Q 186 110 158 174" />' +
          '<path class="gate-body" d="M 176 46 C 232 46 274 62 310 110 C 274 158 232 174 176 174 Q 204 110 176 46 Z" />'
        );
      },
    },
    XNOR: {
      id: "XNOR",
      name: "XNOR Gate",
      type: "Derived Logic Gate",
      inputsCount: 2,
      expressionHtml: 'Y = <span class="overline">A ⊕ B</span>',
      explanation: "The XNOR gate produces HIGH when both inputs are the same.",
      svgCaption: "Standard XNOR Gate Symbol",
      wireAEndX: 168,
      wireBEndX: 168,
      wireYStartX: 329,
      evaluate: logicXnor,
      buildSymbolSvg: function () {
        return (
          '<path class="gate-arc-only" d="M 158 46 Q 186 110 158 174" />' +
          '<path class="gate-body" d="M 176 46 C 232 46 274 62 310 110 C 274 158 232 174 176 174 Q 204 110 176 46 Z" />' +
          '<circle class="gate-bubble" cx="320" cy="110" r="9" />'
        );
      },
    },
  };

  const state = {
    selectedGate: "AND",
    inputA: 0,
    inputB: 0,
  };

  const dom = {};

  function cacheDom() {
    dom.gateButtons = document.querySelectorAll(".gate-card-btn");
    dom.binaryButtons = document.querySelectorAll(".bin-btn");
    dom.resetBtn = document.getElementById("reset-btn");

    dom.gateType = document.getElementById("gate-type");
    dom.gateTitle = document.getElementById("gate-title");
    dom.booleanExpression = document.getElementById("boolean-expression");
    dom.gateExplanation = document.getElementById("gate-explanation");

    dom.controlRowB = document.getElementById("control-row-b");
    dom.singleInputNote = document.getElementById("single-input-note");
    dom.stateTextA = document.getElementById("state-text-a");
    dom.stateTextB = document.getElementById("state-text-b");

    dom.outputCard = document.getElementById("output-card");
    dom.outputIndicatorPill = document.getElementById("output-indicator-pill");
    dom.outputIndicatorText = document.getElementById("output-indicator-text");
    dom.outputValue = document.getElementById("output-value");
    dom.outputStatus = document.getElementById("output-status");
    dom.outputSummary = document.getElementById("output-summary");

    dom.gateDiagram = document.getElementById("gate-diagram");
    dom.gateSymbolLayer = document.getElementById("gate-symbol-layer");
    dom.svgGateCaption = document.getElementById("svg-gate-caption");

    dom.wireGroupA = document.getElementById("wire-group-a");
    dom.wireA = document.getElementById("wire-a");
    dom.pinA = document.getElementById("pin-a");
    dom.arrowA = document.getElementById("arrow-a");
    dom.labelPinA = document.getElementById("label-pin-a");
    dom.valuePinA = document.getElementById("value-pin-a");

    dom.wireGroupB = document.getElementById("wire-group-b");
    dom.wireB = document.getElementById("wire-b");
    dom.valuePinB = document.getElementById("value-pin-b");

    dom.wireGroupY = document.getElementById("wire-group-y");
    dom.wireY = document.getElementById("wire-y");
    dom.valuePinY = document.getElementById("value-pin-y");
    dom.bulbStateText = document.getElementById("bulb-state-text");

    dom.truthTableHead = document.getElementById("truth-table-head");
    dom.truthTableBody = document.getElementById("truth-table-body");
    dom.truthTableMeta = document.getElementById("truth-table-meta");
  }

  function calculateOutput(gateKey, inputA, inputB) {
    const gate = GATES_CONFIG[gateKey];
    if (!gate) {
      return 0;
    }
    if (gate.inputsCount === 1) {
      return gate.evaluate(inputA);
    }
    return gate.evaluate(inputA, inputB);
  }

  function selectGate(gateKey) {
    if (!Object.prototype.hasOwnProperty.call(GATES_CONFIG, gateKey)) {
      return;
    }
    state.selectedGate = gateKey;
    updateSimulator();
  }

  function setInput(inputName, rawValue) {
    const cleanBit = Number(rawValue) === 1 ? 1 : 0;
    if (inputName === "A") {
      state.inputA = cleanBit;
    } else if (inputName === "B") {
      state.inputB = cleanBit;
    } else {
      return;
    }
    updateSimulator();
  }

  function resetSimulation() {
    state.inputA = 0;
    state.inputB = 0;
    updateSimulator();
  }

  function updateGateMenu() {
    dom.gateButtons.forEach(function (btn) {
      const isActive = btn.dataset.gate === state.selectedGate;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function updateInputControls(gate) {
    const isSingleInput = gate.inputsCount === 1;
    dom.controlRowB.hidden = isSingleInput;
    dom.singleInputNote.hidden = !isSingleInput;

    dom.stateTextA.textContent = state.inputA === 1 ? "1 · HIGH" : "0 · LOW";
    dom.stateTextA.className = "state-label " + (state.inputA === 1 ? "state-high" : "state-low");

    dom.stateTextB.textContent = state.inputB === 1 ? "1 · HIGH" : "0 · LOW";
    dom.stateTextB.className = "state-label " + (state.inputB === 1 ? "state-high" : "state-low");

    dom.binaryButtons.forEach(function (btn) {
      const inputName = btn.dataset.input;
      const btnVal = Number(btn.dataset.value);
      const activeVal = inputName === "A" ? state.inputA : state.inputB;
      const isSelected = btnVal === activeVal;

      btn.setAttribute("aria-pressed", String(isSelected));
      btn.classList.remove("is-selected-low", "is-selected-high");
      if (isSelected) {
        btn.classList.add(btnVal === 1 ? "is-selected-high" : "is-selected-low");
      }
    });
  }

  function renderOutputPanel(gate, outputVal) {
    const isHigh = outputVal === 1;
    dom.outputValue.textContent = String(outputVal);
    dom.outputStatus.textContent = isHigh ? "HIGH" : "LOW";
    dom.outputIndicatorText.textContent = isHigh ? "ON" : "OFF";

    dom.outputCard.classList.toggle("is-high", isHigh);
    dom.outputIndicatorPill.classList.toggle("is-high", isHigh);
    dom.outputIndicatorPill.classList.toggle("is-low", !isHigh);
    dom.outputStatus.classList.toggle("is-high", isHigh);
    dom.outputStatus.classList.toggle("is-low", !isHigh);

    if (gate.inputsCount === 1) {
      dom.outputSummary.textContent = "A = " + state.inputA + " → Y = " + outputVal;
    } else {
      dom.outputSummary.textContent =
        "A = " + state.inputA + ", B = " + state.inputB + " → Y = " + outputVal;
    }
  }

  function updateGateDiagram(gate, outputVal) {
    const isSingleInput = gate.inputsCount === 1;

    dom.gateSymbolLayer.innerHTML = gate.buildSymbolSvg();
    dom.svgGateCaption.textContent = gate.svgCaption;

    const wireAY = isSingleInput ? 110 : 72;
    dom.wireA.setAttribute("y1", String(wireAY));
    dom.wireA.setAttribute("y2", String(wireAY));
    dom.wireA.setAttribute("x2", String(gate.wireAEndX));
    dom.pinA.setAttribute("cy", String(wireAY));
    dom.arrowA.setAttribute(
      "points",
      "118," + (wireAY - 5) + " 128," + wireAY + " 118," + (wireAY + 5)
    );
    dom.labelPinA.setAttribute("y", String(wireAY - 4));
    dom.valuePinA.setAttribute("y", String(wireAY + 12));
    dom.valuePinA.textContent = String(state.inputA);

    if (isSingleInput) {
      dom.wireGroupB.style.display = "none";
    } else {
      dom.wireGroupB.style.display = "";
      dom.wireB.setAttribute("x2", String(gate.wireBEndX));
      dom.valuePinB.textContent = String(state.inputB);
    }

    dom.wireY.setAttribute("x1", String(gate.wireYStartX));
    dom.valuePinY.textContent = String(outputVal);
    dom.bulbStateText.textContent = outputVal === 1 ? "ON" : "OFF";

    updateSignalVisualization(outputVal);

    const ariaText = isSingleInput
      ? gate.name +
        " diagram with Input A equals " +
        state.inputA +
        " and Output Y equals " +
        outputVal
      : gate.name +
        " diagram with Input A equals " +
        state.inputA +
        ", Input B equals " +
        state.inputB +
        ", and Output Y equals " +
        outputVal;
    dom.gateDiagram.setAttribute("aria-label", ariaText);
  }

  function updateSignalVisualization(outputVal) {
    dom.wireGroupA.classList.toggle("is-high", state.inputA === 1);
    dom.wireGroupA.classList.toggle("is-low", state.inputA === 0);

    dom.wireGroupB.classList.toggle("is-high", state.inputB === 1);
    dom.wireGroupB.classList.toggle("is-low", state.inputB === 0);

    dom.wireGroupY.classList.toggle("is-high", outputVal === 1);
    dom.wireGroupY.classList.toggle("is-low", outputVal === 0);
  }

  function generateTruthTable(gate) {
    const isSingleInput = gate.inputsCount === 1;

    if (isSingleInput) {
      dom.truthTableHead.innerHTML =
        "<tr><th scope='col'>A</th><th scope='col'>Y</th></tr>";
      dom.truthTableMeta.textContent = "2 combinations · Active combination highlighted";
    } else {
      dom.truthTableHead.innerHTML =
        "<tr><th scope='col'>A</th><th scope='col'>B</th><th scope='col'>Y</th></tr>";
      dom.truthTableMeta.textContent = "4 combinations · Active combination highlighted";
    }

    const combinations = isSingleInput
      ? [{ a: 0 }, { a: 1 }]
      : [
          { a: 0, b: 0 },
          { a: 0, b: 1 },
          { a: 1, b: 0 },
          { a: 1, b: 1 },
        ];

    const fragment = document.createDocumentFragment();

    combinations.forEach(function (row) {
      const result = isSingleInput
        ? calculateOutput(gate.id, row.a, 0)
        : calculateOutput(gate.id, row.a, row.b);

      const tr = document.createElement("tr");
      tr.className = "truth-row";
      tr.setAttribute("tabindex", "0");
      tr.dataset.a = String(row.a);
      if (!isSingleInput) {
        tr.dataset.b = String(row.b);
      }

      const tdA = document.createElement("td");
      tdA.textContent = String(row.a);
      tr.appendChild(tdA);

      if (!isSingleInput) {
        const tdB = document.createElement("td");
        tdB.textContent = String(row.b);
        tr.appendChild(tdB);
      }

      const tdY = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "cell-badge " + (result === 1 ? "is-high" : "is-low");
      badge.textContent = result === 1 ? "1 · HIGH" : "0 · LOW";
      tdY.appendChild(badge);

      const tag = document.createElement("span");
      tag.className = "row-active-tag";
      tag.hidden = true;
      tag.textContent = "Current";
      tdY.appendChild(tag);

      tr.appendChild(tdY);
      fragment.appendChild(tr);
    });

    dom.truthTableBody.innerHTML = "";
    dom.truthTableBody.appendChild(fragment);
  }

  function highlightTruthTableRow(gate) {
    const isSingleInput = gate.inputsCount === 1;
    const rows = dom.truthTableBody.querySelectorAll(".truth-row");

    rows.forEach(function (tr) {
      const rowA = Number(tr.dataset.a);
      const rowB = Number(tr.dataset.b);
      const isMatch = isSingleInput
        ? rowA === state.inputA
        : rowA === state.inputA && rowB === state.inputB;

      tr.classList.toggle("is-current-row", isMatch);
      const tag = tr.querySelector(".row-active-tag");
      if (tag) {
        tag.hidden = !isMatch;
      }
    });
  }

  function updateSimulator() {
    const gate = GATES_CONFIG[state.selectedGate];
    const outputVal = calculateOutput(state.selectedGate, state.inputA, state.inputB);

    dom.gateType.textContent = gate.type;
    dom.gateTitle.textContent = gate.name;
    dom.booleanExpression.innerHTML = gate.expressionHtml;
    dom.gateExplanation.textContent = gate.explanation;

    updateGateMenu();
    updateInputControls(gate);
    renderOutputPanel(gate, outputVal);
    updateGateDiagram(gate, outputVal);
    generateTruthTable(gate);
    highlightTruthTableRow(gate);
  }

  function applyTruthTableRow(row) {
    state.inputA = Number(row.dataset.a) === 1 ? 1 : 0;
    if (row.dataset.b !== undefined) {
      state.inputB = Number(row.dataset.b) === 1 ? 1 : 0;
    }
    updateSimulator();
  }

  function bindEvents() {
    dom.gateButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectGate(btn.dataset.gate);
      });
    });

    dom.binaryButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setInput(btn.dataset.input, btn.dataset.value);
      });
    });

    dom.resetBtn.addEventListener("click", function () {
      resetSimulation();
    });

    dom.truthTableBody.addEventListener("click", function (event) {
      const row = event.target.closest(".truth-row");
      if (!row) {
        return;
      }
      applyTruthTableRow(row);
    });

    dom.truthTableBody.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }
      const row = event.target.closest(".truth-row");
      if (!row) {
        return;
      }
      event.preventDefault();
      applyTruthTableRow(row);
    });
  }

  function initSimulator() {
    cacheDom();
    bindEvents();
    updateSimulator();
  }

  document.addEventListener("DOMContentLoaded", initSimulator);
})();
