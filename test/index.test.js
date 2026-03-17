import {
    capitalizeText,
    createArray,
    obj1,
    obj2,
    CheckPositivity,
    MathUtils,
    Mult,
    obj3
} from "../index.js";

import * as chai from "chai";
let { expect, assert } = chai;
chai.should();

// 🔁 Hooks
before(() => console.log("before"));
after(() => console.log("after"));
beforeEach(() => console.log("beforeEach"));
afterEach(() => console.log("afterEach"));

/* ================= Problem 1 ================= */
describe("capitalizeText", () => {
    it("should return a string", () => {
        expect(capitalizeText("hamada")).to.be.a("string");
    });

    it("should capitalize text", () => {
        expect(capitalizeText("hamada")).to.equal("HAMADA");
    });

    it("should throw error if not string", () => {
        expect(() => capitalizeText(12)).to.throw(TypeError);
    });

    it("should accept only one param", () => {
        expect(() => capitalizeText("a", "b")).to.throw();
    });
});

/* ================= Problem 2 ================= */
describe("createArray", () => {
    it("should return array", () => {
        expect(createArray(3)).to.be.an("array");
    });

    it("should return correct length and include value", () => {
        expect(createArray(3)).to.have.lengthOf(3).and.include(1);
    });

    it("delay test 5 seconds", function (done) {
        this.timeout(6000);
        setTimeout(() => {
            expect(createArray(3)).to.include(1);
            done();
        }, 5000);
    });

    it("using assert", () => {
        assert.isArray(createArray(3));
    });

    it("using should", () => {
        createArray(3).should.include(2);
    });

    it("pending test");
});

/* ================= Problem 3 ================= */
describe("Object equality", () => {
    it("expect deep equal", () => {
        expect(obj1).to.deep.equal(obj2);
    });

    it("should deep equal", () => {
        obj1.should.deep.equal(obj2);
    });

    it("assert deep equal", () => {
        assert.deepEqual(obj1, obj2);
    });
});

/* ================= Problem 4 ================= */
describe("CheckPositivity", () => {
    it("positive number", () => {
        expect(CheckPositivity(4)).to.be.true;
    });

    it("negative number", () => {
        CheckPositivity(-1).should.be.false;
    });

    it("zero", () => {
        assert.isFalse(CheckPositivity(0));
    });
});

/* ================= Problem 5 ================= */
describe("MathUtils", () => {
    let m;

    beforeEach(() => {
        m = new MathUtils();
    });

    it("should have functions", () => {
        assert.isFunction(MathUtils.sub);
        assert.isFunction(MathUtils.prototype.sum);
    });

    it("should be instance", () => {
        assert.instanceOf(m, MathUtils);
    });

    it("sum should work", () => {
        assert.equal(m.sum(2, 3), 5);
    });

    it("sub should work", () => {
        assert.equal(MathUtils.sub(5, 3), 2);
    });

    it("should throw error for invalid params", () => {
        assert.throws(() => m.sum(1));
        assert.throws(() => m.sum("a", 2));
    });
});

/* ================= Problem 6 ================= */
describe("Mult", () => {
    it("should throw error if x <= 0", () => {
        assert.throws(() => Mult(-1));
    });

    it("result should be above 0", () => {
        assert.isAbove(Mult(2), 0);
    });
});

/* ================= Problem 7 ================= */
describe("Nested object", () => {
    it("should include nested object", () => {
        assert.nestedInclude(obj3, { "a.b[0]": { x: 1 } });
    });
});