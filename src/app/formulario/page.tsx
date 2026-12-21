
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { FaArrowAltCircleLeft } from "react-icons/fa";

import FormField from "../components/FormField";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";
import SuccessPopup from "./popup";

export default function FormularioPage() {

  const formRef = useRef<HTMLFormElement | null>(null);

  const [loading, setLoading] = useState(false);
  const [birthdate, setBirthdate] = useState("");
  const [ageError, setAgeError] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = success ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [success]);

  const [address, setAddress] = useState({
    rua: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  /* ================= GOOGLE FORMS ================= */

  const GOOGLE_FORM_URL =
    "https://docs.google.com/forms/d/e/1FAIpQLSd12SdyI9LFEzezy3trORx1kscB0-wNhj23zyl_yVymt9YRsg/formResponse";

  const GOOGLE_FIELDS: Record<string, string> = {
    nome: "entry.1738375320",
    cpf: "entry.636056816",
    nascimento: "entry.1486233748",
    sexo: "entry.247511230",
    whatsapp: "entry.1672476614",
    estadoCivil: "entry.2081310947",
    religiao: "entry.842483882",
    cep: "entry.2111204081",
    rua: "entry.1565762288",
    numero: "entry.2141086465",
    bairro: "entry.950068189",
    cidade: "entry.16634694",
    estado: "entry.465861225",
    complemento: "entry.1329412924",
    batismo: "entry.513661730",
    eucaristia: "entry.1600227531",
    crisma: "entry.27889405",
    matrimonio: "entry.925025562",
    paroquia: "entry.1099568637",
    doenca: "entry.281071712",
    alergia: "entry.1294851362",
    medicamento: "entry.533042143",
    analgesico: "entry.518854177",
    restricoes: "entry.1958417380",
    conheceu: "entry.101184441",
    contatoEmergencia: "entry.1538522795",
    nomeContato: "entry.1985247640",
    autorizaImagem: "entry.1038381750",
  };

  /* ================= FORMATADORES ================= */

  const formatCPF = (e: React.FormEvent<HTMLInputElement>) => {

    let v = e.currentTarget.value.replace(/\D/g, "");

    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2").substring(0, 14);

    e.currentTarget.value = v;
  };

  const formatPhone = (e: React.FormEvent<HTMLInputElement>) => {

    let v = e.currentTarget.value.replace(/\D/g, "");

    v = v
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .substring(0, 15);

    e.currentTarget.value = v;
  };

  /* ================= IDADE ================= */

  const calculateAge = (date: Date) => {

    const today = new Date();

    let age = today.getFullYear() - date.getFullYear();

    const m = today.getMonth() - date.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < date.getDate())) {
      age--;
    }

    return age;
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const value = e.target.value;

    setBirthdate(value);

    if (!value) {
      setAgeError("");
      return;
    }

    const age = calculateAge(new Date(value));

    setAgeError(age < 12 ? "Idade mínima: 12 anos." : "");
  };

  /* ================= CEP ================= */

  const handleCepChange = async (e: React.FormEvent<HTMLInputElement>) => {

    let cep = e.currentTarget.value.replace(/\D/g, "");

    cep = cep.replace(/(\d{5})(\d)/, "$1-$2").substring(0, 9);

    e.currentTarget.value = cep;

    if (cep.length === 9) {

      try {

        const response = await fetch(
          `https://viacep.com.br/ws/${cep.replace("-", "")}/json/`
        );

        const data = await response.json();

        if (!data.erro) {

          setAddress({
            rua: data.logradouro,
            bairro: data.bairro,
            cidade: data.localidade,
            estado: data.uf,
          });

        }

      } catch {
        console.error("Erro ao consultar CEP.");
      }
    }
  };

  /* ================= SUBMIT GOOGLE FORMS ================= */

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    setError("");

    if (ageError) {
      return;
    }

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const googleData = new URLSearchParams();

    Object.entries(GOOGLE_FIELDS).forEach(([fieldName, googleId]) => {

      const value = formData.get(fieldName);

      googleData.append(
        googleId,
        value !== null ? String(value) : ""
      );

    });

    try {

      await fetch(GOOGLE_FORM_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: googleData.toString(),
      });

      /* POPUP SUCESSO */

      setSuccess(true);

      /* RESETAR FORMULÁRIO */

      formRef.current?.reset();

      setBirthdate("");

      setAgeError("");

      setAddress({
        rua: "",
        bairro: "",
        cidade: "",
        estado: "",
      });

    } catch {

      setError("Erro ao enviar inscrição. Tente novamente.");

    } finally {

      setLoading(false);

    }
  };

  /* ================= UI ================= */

  return (

    <div
      className="
        min-h-screen
        bg-gray-100
        py-6 sm:py-10 lg:py-12
        flex flex-col items-center
        px-3 sm:px-4
      "
    >

      <div
        className="
          w-full
          max-w-3xl
          bg-white
          rounded-2xl
          shadow-xl
          p-4 sm:p-6 lg:p-8
          space-y-8 sm:space-y-10
          border-4 border-gray-300
        "
      >

        {/* HEADER */}

        <div className="text-center">

          <h1
            className="
              text-3xl sm:text-4xl
              text-black
              font-bold
            "
          >
            ORDO AMORIS 2027
          </h1>

          <p
            className="
              italic
              text-black
              mt-2
              text-sm sm:text-base
            "
          >
            “A misericórdia é a flor do amor.” – Diário de Santa Faustina, n. 651
          </p>

        </div>

        {/* INFORMAÇÕES */}

        <div
          className="
            bg-gray-100
            text-black
            p-4 sm:p-5
            rounded-lg
            mb-6 sm:mb-8
            space-y-2
            text-sm sm:text-base
            leading-relaxed
          "
        >

          <p>
            <strong>Data:</strong> 23 de janeiro 2027
          </p>

          <p>
            <strong>Música Tema:</strong> O que me rouba de ti - Juninho Cassimiro
          </p>

          <p>
            <strong>Local:</strong> Centro Social Laudato Si
          </p>

          <p>
            <strong>Cidade:</strong> Campinas, SP
          </p>

          <p>
            <strong>Saída:</strong> 23/01/2027 às 07h00 - Paróquia Santa Luzia
          </p>

          <p>
            <strong>Retorno:</strong> 23/01/2027 às 18h00 - Saída do Centro Social Laudato Si
          </p>

          <p>
            <strong>Faixa etária:</strong> 12 a 19 anos
          </p>

          <p>
            <strong>Valor:</strong> R$ 65,00 (sessenta e cinco reais) - inclui transporte e alimentação.
          </p>

        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-8 sm:space-y-10"
        >

          {/* ================= DADOS ================= */}

          <section className="space-y-6">

            <h3 className="section-title">
              Dados do Retirante
            </h3>

            <FormField
              name="nome"
              label="Deus te chama pelo nome, qual é o seu?"
              required
            />

            <FormField
              name="cpf"
              label="CPF"
              placeholder="000.000.000-00"
              onInput={formatCPF}
              required
            />

            <FormField
              name="nascimento"
              label="Data de Nascimento"
              type="date"
              value={birthdate}
              onChange={handleDateChange}
              required
            />

            {ageError && (
              <p className="text-red-600 text-sm sm:text-base">
                {ageError}
              </p>
            )}

            <FormField
              name="sexo"
              label="Sexo"
              as="radio"
              required
              options={[
                { value: "Masculino", label: "Masculino" },
                { value: "Feminino", label: "Feminino" },
              ]}
            />

            <FormField
              name="whatsapp"
              label="WhatsApp"
              placeholder="(19) 999999999"
              onInput={formatPhone}
              required
            />

            <FormField
              name="estadoCivil"
              label="Estado Civil"
              as="select"
              required
              options={[
                { value: "Solteiro", label: "Solteiro" },
                { value: "Casado", label: "Casado" },
                { value: "Divorciado", label: "Divorciado" },
                { value: "Viúvo", label: "Viúvo" },
                { value: "Amasiado", label: "Amasiado" },
              ]}
            />

            <FormField
              name="religiao"
              label="Religião (se tiver)"
              required
            />

          </section>

          {/* ================= ENDEREÇO ================= */}

          <section className="space-y-6">

            <h3 className="section-title">
              Endereço Completo
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <FormField
                name="cep"
                label="CEP"
                placeholder="00000-000"
                onInput={handleCepChange}
                required
              />

              <FormField
                name="rua"
                label="Rua"
                value={address.rua}
                readOnly
                required
              />

              <FormField
                name="numero"
                label="Número"
                required
              />

              <FormField
                name="complemento"
                label="Complemento"
              />

              <FormField
                name="bairro"
                label="Bairro"
                value={address.bairro}
                readOnly
                required
              />

              <FormField
                name="cidade"
                label="Cidade"
                value={address.cidade}
                readOnly
                required
              />

              <FormField
                name="estado"
                label="Estado"
                value={address.estado}
                readOnly
                required
              />

            </div>

          </section>

          {/* ================= SACRAMENTOS ================= */}

          <section className="space-y-6">

            <h3 className="section-title">
              Sacramentos
            </h3>

            {["batismo", "eucaristia", "crisma", "matrimonio"].map((item) => (

              <FormField
                key={item}
                name={item}
                label={`${item.charAt(0).toUpperCase() + item.slice(1)}`}
                as="radio"
                required
                options={[
                  { value: "Sim", label: "Sim" },
                  { value: "Não", label: "Não" },
                ]}
              />

            ))}

            <FormField
              name="paroquia"
              label="Paróquia/Comunidade"
              required
            />

          </section>

          {/* ================= SAÚDE ================= */}

          <section className="space-y-6">

            <h3 className="section-title">
              Saúde
            </h3>

            <FormField
              name="doenca"
              label="Possui doença crônica?"
              as="textarea"
              required
            />

            <FormField
              name="alergia"
              label="Possui alergia?"
              as="textarea"
              required
            />

            <FormField
              name="medicamento"
              label="Faz uso de medicamento controlado?"
              as="textarea"
              required
            />

            <FormField
              name="analgesico"
              label="Pode tomar analgésico?"
              as="radio"
              required
              options={[
                { value: "Sim", label: "Sim" },
                { value: "Não", label: "Não" },
              ]}
            />

            <FormField
              name="restricoes"
              label="Outras restrições"
              as="textarea"
              required
            />

          </section>

          {/* ================= COMPLEMENTAR ================= */}

          <section className="space-y-6">

            <h3 className="section-title">
              Informações Complementares
            </h3>

            <FormField
              name="conheceu"
              label="Como conheceu o Eleutheria?"
              as="select"
              required
              options={[
                { value: "Instagram", label: "Instagram" },
                { value: "Amigos", label: "Amigos" },
                { value: "Pais", label: "Pais" },
                { value: "Missa", label: "Missa" },
                { value: "Outro", label: "Outro" },
              ]}
            />

            <FormField
              name="contatoEmergencia"
              label="Contato de emergência"
              placeholder="(19) 9999999999"
              onInput={formatPhone}
              required
            />

            <FormField
              name="nomeContato"
              label="Nome do contato de emergência"
              required
            />

            <FormField
              name="autorizaImagem"
              label="Autoriza o uso de imagem?"
              as="radio"
              required
              options={[
                { value: "Sim", label: "Sim, autorizo" },
                { value: "Não", label: "Não autorizo" },
              ]}
            />

          </section>

          {/* BOTÃO */}

          <div className="pt-8 sm:pt-12">

            <button
              type="submit"
              disabled={loading}
              style={{ background: "blue", color: "white" }}
              className="
                w-full
                bg-blue-600
                text-white
                py-3
                px-4
                rounded-md
                text-sm sm:text-base
                hover:bg-blue-700
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                focus:ring-offset-2
                transition
                disabled:opacity-70
              "
            >
              {loading ? "Enviando inscrição..." : "Enviar Inscrição"}
            </button>

          </div>

          {/* ERRO */}

          {error && (

            <div className="w-full flex justify-center mt-4">

              <span
                style={{ background: "red", color: "white" }}
                className="
                  bg-red-100
                  border border-red-400
                  text-red-700
                  px-4 py-2
                  rounded-xl
                  font-medium
                  inline-block
                  text-sm sm:text-base
                  text-center
                "
              >
                {error}
              </span>

            </div>

          )}

        </form>

        {/* VOLTAR */}

        <div className="text-center">

          <Link
            href="/"
            style={{ color: "blue" }}
            className="
              inline-flex
              items-center
              gap-2
              text-emerald-600
              text-sm sm:text-base
            "
          >
            <FaArrowAltCircleLeft />
            Voltar para página inicial
          </Link>

        </div>

      </div>

      <FloatingWhatsAppButton />

      <SuccessPopup
        open={success}
        onClose={() => setSuccess(false)}
      />

    </div>
  );
}
