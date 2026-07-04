export class Settings{
    constructor() {
        this.default =new Map([
            ['theme','dark'],
            ['music','trance'],
            ['difficulty','easy']
        ]);
        this.userSettings = new Map();
    }

    set(setting, value) {
        if (this.default.has(setting)) {
            this.userSettings.set(setting, value);
        }else throw new Error("Invalid setting");
    }

    get settings() {
        let copyDefault = new Map(this.default);
        this.userSettings.forEach((value, setting) => {
            copyDefault.set(setting, value);
        })
        return copyDefault;
    }
}
