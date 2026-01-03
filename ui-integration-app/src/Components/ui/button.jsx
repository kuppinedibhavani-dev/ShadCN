import {cn}from "../../lib/utils";
export function Button({className,...props}){
    return(
        <button
        className={cn(
            "px-4 py-2 bg-block text-white rounded hover:bg-gray-800",
            className
        )}
        {...props}/>
    )
}