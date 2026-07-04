import { expect } from "@jest/globals";
import {Settings} from "../app";

test("set method", ()=>{
    const ourSetting = new Settings();
    ourSetting.set('theme','white')
    expect(ourSetting.userSettings.get('theme')).toBe('white');
})

test("unexpected set method", ()=>{
    const ourSetting = new Settings();

    expect(()=> ourSetting.set('ship','white')).toThrow("Invalid setting");
})

test("getter", ()=>{
    const ourSetting = new Settings();
    const defaultSettings = new Map(ourSetting.default);
    ourSetting.set('theme','white');
    expect(ourSetting.settings).toEqual(defaultSettings.set('theme','white'));
})
