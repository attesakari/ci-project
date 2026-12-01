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
})