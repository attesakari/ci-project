import { expect, AssertionError } from "chai"
import difference from "../src/difference.js"


// We can trust that the internal library handles non array inputs so we can just test if it works the intended way
describe("difference.js",()=>{
  it("Should return an array with numbers not found in the other arrays",()=>{
    expect(difference([1, 2], [3, 4], [1, 5])).to.deep.equal([2]);
  })


  it("Should return an empty array while identical arrays",()=>{
    expect(difference([1, 2, 3], [1, 2, 3])).to.deep.equal([]);
  })

  it("Should return error with non array object",()=>{
    expect(difference(1248)).to.deep.equal([]);
  })

})

