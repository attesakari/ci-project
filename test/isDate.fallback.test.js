import { expect, AssertionError } from "chai"
import esmock from "esmock"
import getTag from "../src/.internal/getTag.js"
import isObjectLike from "../src/isObjectLike.js"
import nodeTypes from "../src/.internal/nodeTypes.js"
import isDate from "../src/isDate.js"

describe("isDate.js - fallback implementation (AI-assisted implementation to get branch coverage 60%->100%)", () => {

    let isDate

    before(async () => {
        isDate = await esmock("../src/isDate.js", {
            "../src/.internal/nodeTypes.js": {
                default: null
            }
        })
    })

    it("should return true for a Date object", () => {
        expect(isDate(new Date())).to.equal(true)
    })

    it("should return false for a string", () => {
        expect(isDate("2026-01-01")).to.equal(false)
    })

    it("should return false for null", () => {
        expect(isDate(null)).to.equal(false)
    })

    it("should return false for an ordinary object", () => {
        expect(isDate({})).to.equal(false)
    })
})
describe("isDate.js - Node.js helper implementation (AI-assisted implementation to get branch coverage 60%->100%)", () => {

    let mockedIsDate

    before(async () => {
        const mockedModule = await esmock("../src/isDate.js", {
            "../src/.internal/nodeTypes.js": {
                default: {
                    isDate: (value) => value instanceof Date
                }
            }
        })

        mockedIsDate = mockedModule.default
    })

    it("should return true for a Date object", () => {
        expect(mockedIsDate(new Date())).to.equal(true)
    })

    it("should return false for a string", () => {
        expect(mockedIsDate("2026-01-01")).to.equal(false)
    })

    it("should return false for null", () => {
        expect(mockedIsDate(null)).to.equal(false)
    })

    it("should return false for an array", () => {
        expect(mockedIsDate([1, 2])).to.equal(false)
    })
})