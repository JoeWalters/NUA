import { Fragment } from "react";
import { convertDigitsToDOW } from "../../utility_functions/convertDigitsToDOTW";

export const DisplayOneTimeOrRecurringSchedule = ({ oneTime, ezData }) => {
    const daysOfTheWeek = convertDigitsToDOW(ezData.days);
    if (oneTime) {
        return (
            <>
                <div>{ezData.date.slice(5)}</div>
                {/* <div>{ezData.hour}:{ezData.minute === 0 ? ezData.minute + "0": ezData.minute}</div> */}
                <div>{ezData.hour}:{ezData.minute === 0 ? ezData.minute + "0" : ezData.minute.toString().length === 1 ? "0" + ezData.minute : ezData.minute}</div>
            </>
        )
    } else {
        return (
            <>
                <div>{ezData.hour}:{ezData.minute === 0 ? ezData.minute + "0" : ezData.minute.toString().length === 1 ? "0" + ezData.minute : ezData.minute}</div>
                <div>{daysOfTheWeek.length === 0
                    ? "—"
                    : daysOfTheWeek.length < 7
                        ? daysOfTheWeek.map((day) => {
                            return (
                                <Fragment key={day}>
                                    {day}{day === daysOfTheWeek[daysOfTheWeek.length - 1] ? "" : ","}
                                </Fragment>
                            )
                        }) : <>All</>}
                </div>
            </>
        )
    }
}