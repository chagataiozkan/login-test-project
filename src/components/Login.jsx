import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Form,
  FormFeedback,
  FormGroup,
  Input,
  Label,
} from "reactstrap";

const initialValues = {
  email: "",
  password: "",
  checkbox: false,
};

const errorMessages = {
  email: "Lütfen geçerli bir mail adresi giriniz",
  password: "Lütfen daha güçlü bir şifre seçiniz",
  checkbox: "Devam etmek için şartları kabul etmelisiniz",
};

export default function Login() {
  const [formData, setFormData] = useState(initialValues);

  const [errors, setErrors] = useState({
    email: true,
    password: true,
    checkbox: true,
  });
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    if (!errors.email && !errors.password && !errors.checkbox) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [errors]);

  const history = useHistory();

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

    if (name === "email") {
      if (!emailRegex.test(value)) {
        setErrors((prev) => ({ ...prev, email: true }));
      } else {
        setErrors((prev) => ({ ...prev, email: false }));
      }
    }

    if (name === "password") {
      if (!passwordRegex.test(value)) {
        setErrors((prev) => ({ ...prev, password: true }));
      } else {
        setErrors((prev) => ({ ...prev, password: false }));
      }
    }

    if (name === "checkbox") {
      if (!checked) {
        setErrors((prev) => ({ ...prev, checkbox: true }));
      } else {
        setErrors((prev) => ({ ...prev, checkbox: false }));
      }
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;
    history.push('/success');
  };

  return (
    <Card>
      <CardBody>
        <CardHeader>Giriş</CardHeader>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label for="email">Mail Adresi:</Label>
            <Input
              id="email"
              name="email"
              placeholder="Mail adresinizi giriniz"
              type="email"
              value={formData.email}
              onChange={handleChange}
              invalid={errors.email}
              data-cy="email-input"
            />
            {errors.email && <FormFeedback data-cy="error-message">{errorMessages.email}</FormFeedback>}
          </FormGroup>
          <FormGroup>
            <Label for="password">Şifre:</Label>
            <Input
              id="password"
              name="password"
              placeholder="Şifrenizi giriniz"
              type="password"
              value={formData.password}
              onChange={handleChange}
              invalid={errors.password}
              data-cy="password-input"
            />
            {errors.password && (
              <FormFeedback data-cy="error-message">{errorMessages.password}</FormFeedback>
            )}
          </FormGroup>
          <FormGroup check>
            <Input
              name="checkbox"
              type="checkbox"
              id="checkbox"
              checked={formData.checkbox}
              onChange={handleChange}
              invalid={errors.checkbox}
              data-cy="checkbox-input"
            />{" "}
            <Label htmlFor="checkbox" check>
              Şartları kabul ediyorum.
            </Label>
            {errors.checkbox && (
              <FormFeedback data-cy="error-message">{errorMessages.checkbox}</FormFeedback>
            )}
          </FormGroup>
          <Button data-cy="submit-button" type="submit" disabled={!isValid}>Giriş Yap</Button>
        </Form>
      </CardBody>
    </Card>
  );
}
