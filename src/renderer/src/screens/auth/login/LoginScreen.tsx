export const LoginScreen = () => {
  return (
    <div className="w-full grow bg-neutral-950/95 flex items-center justify-center">
      <div className="w-[500px] h-[600px] border-neutral-800 border rounded bg-neutral-900 p-8 gap-4 flex flex-col">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-white text-sm font-medium">
            Email
          </label>
          <input
            name="email"
            type="text"
            className="px-3 py-2 w-full text-sm border border-neutral-800 rounded text-white"
            placeholder="hola"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-white text-sm font-medium">
            Contraseña
          </label>
          <input
            name="password"
            type="password"
            className="px-3 py-2 w-full text-sm border border-neutral-800 rounded text-white"
            placeholder="******"
          />
        </div>
      </div>
    </div>
  );
};
