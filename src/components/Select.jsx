import React from "react";
import "./Select.css";

function Select({ options, value, onChange, label, id }) {
  return (
    <div className="select">
      {label && (
        <label className="select__label" htmlFor={id}>
          {label}
        </label>
      )}
      <select
        id={id}
        className="select__control"
        value={value}
        onChange={onChange}
      >
        {options.map(function (option) {
          return (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          );
        })}
      </select>
    </div>
  );
}

export default Select;
