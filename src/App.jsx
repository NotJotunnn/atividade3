import { useForm } from "react-hook-form";
import { useHookFormMask } from "use-mask-input";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const registerWithMask = useHookFormMask(register);



  return (
    <form onSubmit={handleSubmit(() => alert("dados enviados com sucesso!"))}>
      <input placeholder="nome" {...register("nome", { required: true })} />
      {errors.nome && <p>Nome é necessário</p>}
      <input placeholder="email" type="email" {...register("email", { required: true })} />
      {errors.email && <p>Email é necessário</p>}
      <input placeholder="celular" type="tel" {...registerWithMask("telefone", ["(99) 9 9999-9999", "9 9999-9999"],  { required: true })} />
      {errors.telefone && <p>telefone é necessário</p>}
      <input placeholder="senha" type="password" {...register("senha", { required: true })} />
      {errors.senha && <p>senha é necessário</p>}
      <input type="submit" placeholder="Enviar"/>
    </form>
  );
}

export default App;
