import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Form,
  FormGroup,
  Input,
  Label,
} from "reactstrap";

const initialValues = {
  email: "",
  password: "",
  checkbox: false,
};

export default function Login() {
  const [formData, setFormData] = useState(initialValues);
  return (
    <Card>
      <CardBody>
        <CardHeader>Giriş</CardHeader>
        <Form>
          <FormGroup>
            <Label for="email">Mail Adresi:</Label>
            <Input
              id="email"
              name="email"
              placeholder="Mail adresinizi giriniz"
              type="email"
            />
          </FormGroup>
          <FormGroup>
            <Label for="password">Şifre:</Label>
            <Input
              id="password"
              name="password"
              placeholder="Şifrenizi giriniz"
              type="password"
            />
          </FormGroup>
          <FormGroup check>
            <Input name="checkbox" type="checkbox" id="checkbox" />{" "}
            <Label htmlFor="checkbox" check>
              Şartları kabul ediyorum.
            </Label>
          </FormGroup>
          <Button>Giriş Yap</Button>
        </Form>
      </CardBody>
    </Card>
  );
}