import { expect, AssertionError } from "chai"
import isSymbol from "../src/isSymbol.js"
import isObjectLike from "../src/isObjectLike.js"
import toNumber from "../src/toNumber.js"

// Test cases for toNumber.js
describe("toNumber.js test", () => {

    it("Should return float for a float", ()=>
    {
        expect(toNumber(6.7)).to.equal(6.7)
    })

    it("Should convert binary string", () => 
    {
        expect(toNumber("0b1111")).to.equal(15)
    })
    
    it("Should convert octal string", () => 
    {
        expect(toNumber("0o17")).to.equal(15)
    })

    it("Should test invalid hexadecimal", () => 
    {
        expect(toNumber("-0x10")).to.be.NaN
    })

    it("Should return NaN for a Symbol", () => 
    {
        expect(toNumber(Symbol("test"))).to.be.NaN
    })

    it("Should convert object with valueOf", () => 
    {
        expect(toNumber({ valueOf: () => 10 })).to.equal(10)
    })

    it("Should convert object without function valueOf", () => 
    {
        expect(toNumber({ valueOf: 10 })).to.be.NaN
    })

    it("Should return zero from object valueOf", () => 
    {
        expect(toNumber({ valueOf: () => 0 })).to.equal(0)
    })
})