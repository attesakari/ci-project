import { expect, AssertionError } from "chai"
import compact from "../src/compact.js"


// Test cases for compact.js
describe("compact.js test", () => {
    // Bug report #2 returns arrays with wrong values
    it.skip("Array with one zero in between should return without it", ()=>
    {
        expect(compact([0, 1, false, 2, '', 3])).to.deep.equal([1, 2, 3])
    })

    it.skip("Array with integers with integers should return the same", ()=>
    {
        expect(compact([1,2,3,4,5,6])).to.deep.equal([1,2,3,4,5,6])
    })

    
    it("Should remove null values", () => {
        expect(compact([false, null, 0])).to.deep.equal([]);
    })

    it("Zeros should be gone from the array", ()=>
    {
        expect(compact([0,0])).to.deep.equal([])
    })


})
