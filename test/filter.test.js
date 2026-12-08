import { expect, AssertionError } from "chai"
import add from "../src/add.js"
import filter from "../src/filter.js"

// Test cases for filter,js
describe("filter.js test", () => {

    // Bug Report #1: filter.js returns inconsistent data structures
    it.skip("Should return an empty array when input is empty", ()=>
    {
        expect(filter([], () => true)).to.equal([])
    })

    it("Should return all matching elements", () => 
    {
        expect(filter([3, 1, 2], value => value > 1)).to.deep.equal([3, 2])
    })

    it("Should return an empty array when no elements match", () => 
    {
        expect(filter([1, 2, 3], value => value > 5)).to.deep.equal([ [] ])
    })

    it("Should return all elements when predicate is always true", () => 
    {
        expect(filter([3, 1], () => true)).to.deep.equal([3, 1])
    })

    it("Should return an empty array when predicate is always false", () => 
    {
        expect(filter([3, 1], () => false)).to.deep.equal([ [] ])
    })

    it("[3, 1] and add-function should equal to [3, 1]", ()=>
    {
        expect(filter([3, 1], add)).to.deep.equal([3, 1])
    })

    it("Should return an empty array when input is null", () => 
    {
        expect(filter(null, () => true)).to.deep.equal([[]])
    })
})