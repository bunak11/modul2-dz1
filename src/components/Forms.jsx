import React, { useState, useRef } from "react";

const initialState = {
  email: "",
  password: "",
  confirmPassword: ""
};

const useStor = () => {
  const [state, setState] = useState(initialState);

  return {
    getState: () => state,
    updateState: (fieldName, newValue) => {
      setState({ ...state, [fieldName]: newValue });
    },
  };
};

const sendData = (formData) => {
  console.log("Данные формы отправлены:", formData);
  alert("Данные формы отправлены! Проверьте консоль.");
};

const inputFields = [
  { name: "email", type: "email", placeholder: "Почта" },
  { name: "password", type: "password", placeholder: "Пароль" },
  { name: "confirmPassword", type: "password", placeholder: "Повторить пароль" }
];

export const Forms = () => {
  const { getState, updateState } = useStor();
  const [passwordError, setPasswordError] = useState(null);

  const submitButtonRef = useRef(null);

  const onChange = ({ target }) => {
    updateState(target.name, target.value);

    const { password, confirmPassword } = { ...getState(), [target.name]: target.value };

    if (password && confirmPassword) {
      if (password !== confirmPassword) {
        setPasswordError("Пароли не совпадают");
      } else {
        setPasswordError(null);

        // фокусируем кнопку, только если она уже активна
        setTimeout(() => {
          submitButtonRef.current?.focus();
        }, 0);
      }
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!passwordError) {
      sendData(getState());
    }
  };

  const state = getState();
  const passwordMatch = !passwordError && state.password && state.confirmPassword;

  return (
    <div className="forms">
      <form onSubmit={onSubmit}>
        {passwordError && <div style={{ color: "red" }}>{passwordError}</div>}

        {inputFields.map((field, index) => (
          <input
            key={index}
            name={field.name}
            value={state[field.name]}
            type={field.type}
            placeholder={field.placeholder}
            onChange={onChange}
          />
        ))}

        <button
          ref={submitButtonRef}
          type="submit"
          disabled={!passwordMatch}
        >
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};
