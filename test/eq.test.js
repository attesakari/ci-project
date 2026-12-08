import { expect, AssertionError } from "chai"
import eq from "../src/eq.js"



describe("eq.js test", () => {

    it("1 and 1 should return true", ()=>
    {
        expect(eq(1,1)).to.equal(true)
    })
    it("a and a should return true", ()=>
    {
        expect(eq("a","a")).to.equal(true)
    })
    it("NaN and NaN should return true", ()=>
    {
        expect(eq(NaN,NaN)).to.equal(true)
    })

 
    it("1 and a should return false", ()=>
    {
        expect(eq(1,"a")).to.equal(false)
    })

    it("n and bingo should return false", ()=>
    {
        expect(eq("n","bingo")).to.equal(false)
    })
    it("NaN and 1 should return false", ()=>
    {
        expect(eq(NaN,1)).to.equal(false)
    })
})