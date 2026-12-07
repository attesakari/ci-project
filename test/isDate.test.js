import { expect, AssertionError } from "chai"
import getTag from "../src/.internal/getTag.js"
import isObjectLike from "../src/isObjectLike.js"
import nodeTypes from "../src/.internal/nodeTypes.js"
import isDate from "../src/isDate.js"

// Test cases for isDate.js
describe("isDate.js test", () => {

    it("Should return true for a new Date object", ()=>
    {
        expect(isDate(new Date)).to.equal(true)
    })

    it("Should return true for an invalid Date object aswell", () => 
    {
        expect(isDate(new Date('not a date'))).to.equal(true)
    })

    it("Should return false for a date as a string", () => 
    {
        expect(isDate('Mon June 7 2067')).to.equal(false)
    })

    it("Should return false for a integer", () => 
    {
        expect(isDate(67)).to.equal(false)
    })

    it("Should return false for null", () => 
    {
        expect(isDate(null)).to.equal(false)
    })
    
    it("Should return false for function", () => 
    {
        expect(isDate(() => true)).to.equal(false)
    })

    it("Should return false for an array", () => 
    {
        expect(isDate([6, 7])).to.equal(false)
    })
    
    it("should return false for an ordinary object", () => 
    {
        expect(isDate({})).to.equal(false)
    })

    it("should return false for a boolean", () => 
    {
        expect(isDate(true)).to.equal(false)
    })

    it("should return false for undefined", () => 
    {
        expect(isDate(undefined)).to.equal(false)
    })

    it("should return false for a regular expression", () => 
    {
        expect(isDate(/test/)).to.equal(false)
    })

})
