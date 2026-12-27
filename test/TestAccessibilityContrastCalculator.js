import {describe, it, assert} from "teevi/src/teevi.js"
import "../src/AccessibilityContrastCalculator.js"

describe("AccessibilityContrastCalculator", function () {
    it("normalizes initial hex values just like later changes", function () {
        const calculator = document.createElement("accessibility-contrast-calculator")
        calculator.setAttribute("storage", "false")
        calculator.setAttribute("bg", "fff")
        calculator.setAttribute("fg", "369")
        document.body.append(calculator)
        try {
            assert.equal(calculator.backgroundColor, "#ffffff")
            assert.equal(calculator.foregroundColor, "#336699")
        } finally {
            calculator.remove()
        }
    })

    it("keeps the last valid color until an incomplete edit is corrected", function () {
        const calculator = document.createElement("accessibility-contrast-calculator")
        calculator.setAttribute("storage", "false")
        document.body.append(calculator)
        try {
            const input = calculator.querySelector(".input-fg-hex")
            const previous = calculator.foregroundColor
            input.value = "#fffff"
            input.dispatchEvent(new Event("blur"))
            assert.equal(calculator.foregroundColor, previous)
            assert.true(input.classList.contains("is-invalid"))
            assert.equal(input.getAttribute("aria-invalid"), "true")
            input.value = "#000"
            input.dispatchEvent(new Event("blur"))
            assert.equal(calculator.foregroundColor, "#000000")
            assert.false(input.classList.contains("is-invalid"))
            assert.false(input.hasAttribute("aria-invalid"))
        } finally {
            calculator.remove()
        }
    })
})
