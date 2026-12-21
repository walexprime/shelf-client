import { StatusOptions } from "../constant";
import StatusButton from "./StatusButton";

function StatusSelector({status, onChange}) {
    return (
        <div className="flex flex-wrap gap-2">
            {StatusOptions.map(option => (
                <StatusButton
                key={option}
                option={option}
                isActive={status === option}
                onSelect={onChange}
                />
            ))}
        </div>
    )
}

export default StatusSelector;