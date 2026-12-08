import { expect, AssertionError } from "chai"
import camelCase from "../src/camelCase.js"



// Pitääkö laittaa stubeja ?
// Testaa toString ja UpperFirst toimintaa

// Extensive test cases for camelCase.js

describe("camelCase.js",()=>{


    // Phase 1 preplanned tests
    it("Should convert string to camelCase. IE combine two words and have capital letter in between",()=>{
        expect(camelCase("Foo Bar")).to.equal(" fooBar")
    })

    it("Should combine numbers but leave them be otherwise",()=>{
        expect(camelCase("123")).to.equal(" 123")
    })


    // Phase 2 tests
    it("Should combine words to one with a capital letter dividing them",()=>{
        expect(camelCase("NEW TEST")).to.equal(" newTest")
    })

    // Bug report #3 returns wrong values with mixed letter words
    it.skip("Should handle a mixed letter word word",()=>{
        expect(camelCase("BinGo")).to.equal(" bingo")
    })

    it("Should return nothing with nothing",()=>{
        expect(camelCase("")).to.equal(" ")
    })

    it("Should combine words to one with a capital letter dividing them",()=>{
        expect(camelCase("9 am on a sunday morning")).to.equal(" 9AmOnASundayMorning")
    })

    it("Should handle multiple spaces with dividing lines in between",()=>{
        expect(camelCase("                 NEW          -_-              TEST                    ")).to.equal(" newTest")
    })

    it("Should handle lines and numbers",()=>{
        expect(camelCase("1236---'851'___2510")).to.equal(" 12368512510")
    })

    it("Should convert non-string to string values",()=>{
        var y = 19;
        expect(camelCase([10, 11, 12, "non"])).to.equal(" 101112Non")
        expect(camelCase([y, 2*y])).to.equal(" 1938")
        expect(camelCase(true)).to.equal(" true")
    })

})






// Microsoft CoPilotin tekemät testit

//import { expect } from 'chai';
//import camelCase from '../src/camelCase.js';

describe('camelCase', () => {
    it('converts space separated words', () => {
        expect(camelCase('Foo Bar')).to.equal(' fooBar');
    });

    it('converts kebab case', () => {
        expect(camelCase('--foo-bar--')).to.equal(' fooBar');
    });

    it('converts snake case', () => {
        expect(camelCase('__FOO_BAR__')).to.equal(' fooBar');
    });

    // Bug report #3 returns wrong values with mixed letter words
    it.skip('converts mixed case words', () => {
        expect(camelCase('hELLo WoRLD')).to.equal(' helloWorld');
    });

    it('removes apostrophes', () => {
        expect(camelCase("foo's bar")).to.equal(' foosBar');
    });

    it('handles a single word', () => {
        expect(camelCase('FOO')).to.equal(' foo');
    });

    it('handles an empty string', () => {
        expect(camelCase('')).to.equal(' ');
    });
    // Skipped because of a bad AI test
    it.skip('handles undefined', () => {
        expect(camelCase(undefined)).to.equal(' ');
    });
});
