import { expect, AssertionError } from "chai"
import add from "../src/add.js"


// Test cases for add,js
describe("add.js test", () => {

    it("Should return 5 with augend as 2 and addend as 3", ()=>
    {
        expect(add(2,3)).to.equal(5)
    })

    it("3+6 should not equal to 3", ()=>
    {
        expect(add(3, 6)).not.to.equal(3)
    })

    it("Should support negative numbers", () => 
    {
        expect(add(-5, -3)).to.equal(-8)
    })

    it("Should support adding a negative and a positive number", () => 
    {
        expect(add(-5, 10)).to.equal(5)
    })

    it("Should support floats numbers", () => 
    {
        expect(add(2.5, 3.5)).to.equal(6)
    })

    it("Should handle numeric strings", () => 
    {
        expect(add("2", "3")).to.equal("23")
    })
})