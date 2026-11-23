import type { Calendar } from "../../src/@types";
import { timeString } from "../../src/utils/functions";
import { PRESET_CALENDARS } from "../../src/utils/presets";
import { vi, test, expect, describe } from "vitest";

const GREGORIAN: Calendar = PRESET_CALENDARS.find(
    (p) => p.name == "Gregorian Calendar"
);

// TODO: Might want to add support for non-standard time systems in future
describe('timeString formatting', () => {
    const TIME_FORMAT = "%{hh}:%{mm}:%{ss}";
    const NO_PAD_TIME_FORMAT = "%{h}:%{m}:%{s}";
    const US_TIME_FORMAT = "%{gg}:%{mm}:%{ss}%{a}";

    test.each([
        [0, "00:00:00", "0:0:0"],
        [1, "00:00:01", "0:0:1"],
        [2, "00:00:02", "0:0:2"],
        [59, "00:00:59", "0:0:59"],
        [60, "00:01:00", "0:1:0"],
        [61, "00:01:01", "0:1:1"],
        [90, "00:01:30", "0:1:30"],
        [119, "00:01:59", "0:1:59"],
        [120, "00:02:00", "0:2:0"],
        [121, "00:02:01", "0:2:1"],
        [3599, "00:59:59", "0:59:59"],
        [3600, "01:00:00", "1:0:0"],
        [3601, "01:00:01", "1:0:1"],
        [3659, "01:00:59", "1:0:59"],
        [3660, "01:01:00", "1:1:0"],
        [3661, "01:01:01", "1:1:1"],
        [3719, "01:01:59", "1:1:59"],
        [3720, "01:02:00", "1:2:0"],
        [3721, "01:02:01", "1:2:1"],
        [-1, "- 00:00:01", "- 0:0:1"],
        [-2, "- 00:00:02", "- 0:0:2"],
        [-59, "- 00:00:59", "- 0:0:59"],
        [-60, "- 00:01:00", "- 0:1:0"],
        [-61, "- 00:01:01", "- 0:1:1"],
        [-90, "- 00:01:30", "- 0:1:30"],
        [-119, "- 00:01:59", "- 0:1:59"],
        [-120, "- 00:02:00", "- 0:2:0"],
        [-121, "- 00:02:01", "- 0:2:1"],
        [-3599, "- 00:59:59", "- 0:59:59"],
        [-3600, "- 01:00:00", "- 1:0:0"],
        [-3601, "- 01:00:01", "- 1:0:1"],
        [-3659, "- 01:00:59", "- 1:0:59"],
        [-3660, "- 01:01:00", "- 1:1:0"],
        [-3661, "- 01:01:01", "- 1:1:1"],
        [-3719, "- 01:01:59", "- 1:1:59"],
        [-3720, "- 01:02:00", "- 1:2:0"],
        [-3721, "- 01:02:01", "- 1:2:1"],
    ])('basic time: %i', (ts:number, expected:string, no_pad_expected: string) => {
        expect(timeString(ts, GREGORIAN, TIME_FORMAT)).toBe(expected);
        expect(timeString(ts, GREGORIAN, NO_PAD_TIME_FORMAT)).toBe(no_pad_expected);
    });

    test.each([
        [86399, "23:59:59"],
        [86400, "24:00:00"],
        [86401, "24:00:01"],
        [86459, "24:00:59"],
        [86460, "24:01:00"],
        [86461, "24:01:01"],
        [359999, "99:59:59"],
        [360000, "100:00:00"],
        [360001, "100:00:01"],
        [360059, "100:00:59"],
        [360060, "100:01:00"],
        [360061, "100:01:01"],
        [-86399, "- 23:59:59"],
        [-86400, "- 24:00:00"],
        [-86401, "- 24:00:01"],
        [-86459, "- 24:00:59"],
        [-86460, "- 24:01:00"],
        [-86461, "- 24:01:01"],
        [-359999, "- 99:59:59"],
        [-360000, "- 100:00:00"],
        [-360001, "- 100:00:01"],
        [-360059, "- 100:00:59"],
        [-360060, "- 100:01:00"],
        [-360061, "- 100:01:01"],
    ])('multi-day without carry: %i', (ts:number, expected:string) => {
        expect(timeString(ts, GREGORIAN, TIME_FORMAT)).toBe(expected);
    });

    test.each([
        [0, "00:00:00", "12:00:00am"],
        [1, "00:00:01", "12:00:01am"],
        [3599, "00:59:59", "12:59:59am"],
        [3600, "01:00:00", "01:00:00am"],
        [43199, "11:59:59", "11:59:59am"],
        [43200, "12:00:00", "12:00:00pm"],
        [43201, "12:00:01", "12:00:01pm"],
        [46799, "12:59:59", "12:59:59pm"],
        [46800, "13:00:00", "01:00:00pm"],
        [46801, "13:00:01", "01:00:01pm"],
        [86399, "23:59:59", "11:59:59pm"],
        [-1, "- 00:00:01", "- 12:00:01am"],
        [-3599, "- 00:59:59", "- 12:59:59am"],
        [-3600, "- 01:00:00", "- 01:00:00am"],
        [-43199, "- 11:59:59", "- 11:59:59am"],
        [-43200, "- 12:00:00", "- 12:00:00pm"],
        [-43201, "- 12:00:01", "- 12:00:01pm"],
        [-46799, "- 12:59:59", "- 12:59:59pm"],
        [-46800, "- 13:00:00", "- 01:00:00pm"],
        [-46801, "- 13:00:01", "- 01:00:01pm"],
        [-86399, "- 23:59:59", "- 11:59:59pm"],
        // 12-hour clock behaviour is currently undefined beyond 24 hours because it doesn't make sense without carrying over into days
    ])('12-hour clock: %i', (ts:number, expected_24:string, expected_12:string) => {
        expect(timeString(ts, GREGORIAN, TIME_FORMAT)).toBe(expected_24);
        expect(timeString(ts, GREGORIAN, US_TIME_FORMAT)).toBe(expected_12);
    });

    // test('Negative time is not allowed', () => {
    //     expect(() => timeString(-1, GREGORIAN, TIME_FORMAT)).toThrow();
    // });

    test.each([
        ["%{h}:%{mm}:%{ss}", 28901, "8:01:41"],
        ["%{hh}:%{mm}:%{ss}%{a}", 28901, "08:01:41am"],
        ["%{g}:%{mm}:%{ss} %{a}", 28901, "8:01:41 am"],
        ["%{h}:%{mm}:%{ss}", 35999, "9:59:59"],
        ["%{hh}:%{mm}:%{ss}", 35999, "09:59:59"],
        ["%{h}:%{mm}:%{ss}", 36000, "10:00:00"],
        ["%{hh}:%{mm}:%{ss}", 36000, "10:00:00"],
        ["%{h}:%{mm}:%{ss}", 72101, "20:01:41"],
        ["%{g}:%{mm}:%{ss} %{a}", 72101, "8:01:41 pm"],
        ["%{hh}!%{mm}.%{ss}->%{a}", 28901, "08!01.41->am"],
    ])('formatting: %{s}, %i', (timeFormat:string, ts:number, expected:string) => {
        expect(timeString(ts, GREGORIAN, timeFormat)).toBe(expected);
    });



    test.each([
        ["%{h}:%{mm}:%{ss}", 28901, "8:01:41"],
        ["%{hh}:%{mm}:%{ss}%{a}", 28901, "08:01:41am"],
        ["%{g}:%{mm}:%{ss} %{a}", 28901, "8:01:41 am"],
        ["%{h}:%{mm}:%{ss}", 35999, "9:59:59"],
        ["%{hh}:%{mm}:%{ss}", 35999, "09:59:59"],
        ["%{h}:%{mm}:%{ss}", 36000, "10:00:00"],
        ["%{hh}:%{mm}:%{ss}", 36000, "10:00:00"],
        ["%{h}:%{mm}:%{ss}", 72101, "20:01:41"],
        ["%{g}:%{mm}:%{ss} %{a}", 72101, "8:01:41 pm"],
        ["%{hh}!%{mm}.%{ss}->%{a}", 28901, "08!01.41->am"],
    ])('calendar time format: %s, %i', (timeFormat:string, ts:number, expected:string) => {
        const calendar = PRESET_CALENDARS.find(
            (p) => p.name == "Gregorian Calendar"
        );
        calendar.timeFormat = timeFormat
        expect(timeString(ts, GREGORIAN)).toBe(expected);
    })
});