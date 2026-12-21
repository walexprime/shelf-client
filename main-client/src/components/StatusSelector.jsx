import { statusOptions } from "../constants";
import StatusButton from "./StatusButton";

function StatusSelector({status, onChange}) {
    return (
        <div className="flex flex-wrap gap-2">
            {statusOptions.map(option => (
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