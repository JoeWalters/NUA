import { Fragment } from "react";
import { GoTrash } from "react-icons/go";
import { describeCron } from "../../../utility_functions/describeCron";

export function CronScheduleTable({ returnData, handleDeleteCron, handleCronToggle, submitButtonRef }) {
    return (
        <div className="overflow-x-auto border border-base-300 rounded-lg shadow-sm mb-8">
        <table className="table table-zebra">
            <thead>
                <tr className="font-bold sm:text-xl" align="center">
                    <th>Cron</th>
                    <th>Action</th>
                    <th>Off/On</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                    {
                        returnData.cronData.length ? returnData?.cronData?.map((cronData) => {
                            return (
                                <Fragment key={cronData.id}>
                                    <tr align="center">
                                        <td className="w-1/4">
                                            {/* The raw expression stays visible; the sentence sits under it. */}
                                            <div className="text-xs sm:text-sm font-mono">{cronData.crontime}</div>
                                            {(() => {
                                                const described = describeCron(cronData.crontime);
                                                return (
                                                    <div className={`text-xs ${described.valid ? 'opacity-70' : 'text-error'}`}>
                                                        {described.valid ? described.description : described.error}
                                                    </div>
                                                );
                                            })()}
                                        </td>
                                        <td className={`uppercase ${cronData.crontype === 'block' ? 'text-red-500' : 'text-green-500'}`}>
                                            {cronData.crontype}
                                        </td>
                                        <td>
                                            <input
                                                type="checkbox"
                                                className="toggle toggle-success"
                                                data-crontimeid={cronData?.id}
                                                data-deviceid={cronData?.deviceId}
                                                data-jobname={cronData?.jobName}
                                                data-crontime={cronData?.crontime}
                                                data-crontype={cronData?.crontype}
                                                checked={cronData?.toggleCron}
                                                // data-macaddress={cronData?.macAddress}
                                                onChange={e => handleCronToggle(e)}
                                            />
                                        </td>
                                        <td className="w-3 h-3">
                                            <div
                                                // className="bg-red-500 hover:bg-red-200 btn btn-circle animate-pulse"
                                                className="w-fit hover:cursor-pointer"
                                                onClick={e => handleDeleteCron(e)}
                                                data-id={cronData?.id}
                                                data-jobname={cronData?.jobName}
                                            >
                                            <GoTrash
                                                className="flex items-center justify-center z-10 w-6 h-6 pointer-events-none"
                                                ref={submitButtonRef}
                                            />
                                            </div>
                                        </td>
                                    </tr>
                                </Fragment>
                            )
                        }) : <></>
                    }
            </tbody>
        </table>
        </div>
    );
}