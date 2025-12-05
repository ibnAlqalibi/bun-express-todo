import {describe, expect, it} from "bun:test"
import { sayHello } from "../src/hello"

describe('bun runner test hello', ()=>{
    it('should run without errors', ()=>{
        const response = sayHello('ibnoe')
        expect(response).toBe("Hello ibnoe")
    })

    it('should run without errors 2', ()=>{
        const response = sayHello('abdul')
        expect(response).toBe("Hello abdul")
    })
})