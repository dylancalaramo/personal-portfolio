import { Element } from "react-scroll";
import SectionHeader from "../ui/SectionHeader";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useScroll } from "../context/ScrollContext";
import { IoSend } from "react-icons/io5";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import TextInput from "../ui/TextInput";
import Textarea from "../ui/Textarea";
import { useMutation } from "@tanstack/react-query";
import { FaGithubSquare, FaLinkedin, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const { scroll } = useScroll();
  const contactSectionRef = useRef<HTMLElement>(null);
  const phoneNumberRef = useRef<HTMLElement>(null);
  const [nameInput, setNameInput] = useState<string>("");
  const [emailInput, setEmailInput] = useState<string>("");
  const [sendResult, setSendResult] = useState<string>("");
  const [showSendResult, setShowSendResult] = useState<boolean>(false);
  const [messageInput, setMessageInput] = useState<string>("");

  const contactSectionPosition = useMemo(() => {
    if (contactSectionRef.current) {
      const pageSize = document.body.getBoundingClientRect();
      const position = contactSectionRef.current.getBoundingClientRect();
      return position.top - pageSize.top - 500;
    } else {
      return 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contactSectionRef.current]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("+639089910403");
    } catch {
      if (phoneNumberRef.current) {
        phoneNumberRef.current.textContent = "Failed to copy";
      }
    }
  };

  useEffect(() => {
    if (contactSectionRef.current && scroll > contactSectionPosition) {
      setIsScrolled(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scroll]);

  const handleSubmit = async (
    form: FormEvent<HTMLFormElement>
  ): Promise<boolean> => {
    form.preventDefault();
    const formData = new FormData();
    formData.append("name", nameInput);
    formData.append("email", emailInput);
    formData.append("message", messageInput);
    formData.append(
      "subject",
      "[Persona Portfolio] " + nameInput + " has sent you a message"
    );
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    formData.append("access_key", accessKey);

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    });

    const data = await response.json();

    if (data.success) {
      setSendResult("Submit success!");
      setShowSendResult(true);
      setNameInput("");
      setEmailInput("");
      setMessageInput("");
      return true;
    } else {
      setSendResult(data.message);
      setShowSendResult(true);
      return false;
    }
  };

  const { mutate: onSubmit, isPending } = useMutation({
    mutationFn: (x: FormEvent<HTMLFormElement>) => handleSubmit(x),
    mutationKey: ["submit"],
  });

  useEffect(() => {
    if (showSendResult) {
      const delayHide = setTimeout(() => {
        setShowSendResult(false);
      }, 2000);

      return () => {
        clearTimeout(delayHide);
      };
    }
  }, [showSendResult]);

  useEffect(() => {
    console.log(isScrolled);
  }, [isScrolled]);

  return (
    <Element name="contact">
      <section
        className="min-h-screen h-fit text-[100px] w-full font-funnel-sans gap-4 flex flex-col items-center justify-center max-w-3xl mx-auto p-4"
        ref={contactSectionRef}
      >
        <div className="w-full flex text-center justify-center [&_*]:mx-auto">
          <SectionHeader
            isScrolled={isScrolled}
            headerText="Contact Me"
            textDirection="center"
          />
        </div>
        <span className="lg:text-[25px] text-[20px]">Lets get in touch</span>
        {/* <div className="w-20 h-100 bg-red-100"></div> */}
        <form
          className="w-full h-full text-[20px] grid grid-rows-[repeat(3,min-content)] items-center gap-4 justify-items-center card"
          onSubmit={(form) => onSubmit(form)}
        >
          {/*Email container */}
          <div className="flex flex-row gap-4 w-full">
            <TextInput
              value={nameInput}
              onChange={setNameInput}
              id={"name"}
              placeholder="Your name"
            />
            <TextInput
              value={emailInput}
              onChange={setEmailInput}
              id={"email"}
              placeholder="Your Email"
              type="email"
            />
          </div>
          {/*Message container */}
          <Textarea
            value={messageInput}
            onChange={setMessageInput}
            id={"message"}
            placeholder="Your message"
          />

          {/*Button container*/}
          <div className="flex flex-row w-full h-fit text-[15px] items-center gap-3 ">
            <button
              type="submit"
              className={`w-fit p-2 rounded-md text-white shadow-[0px_3px_0px_0px] flex flex-row items-center gap-2 cursor-pointer
              ${
                isPending
                  ? "bg-gray-400 shadow-gray-700"
                  : "bg-blue-400 shadow-blue-700"
              }`}
              disabled={isPending ? true : false}
            >
              {isPending ? (
                <AiOutlineLoading3Quarters className="animate-spin" />
              ) : (
                <IoSend />
              )}
              {isPending ? "Sending" : "Send"}
            </button>
            <span
              className={`select-none pointer-events-none text-white p-2 rounded-md transition-opacity duration-200 ease-in ${
                showSendResult ? "opacity-100" : "opacity-0"
              }
              ${
                sendResult === "Submit success!" ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {sendResult}
            </span>
          </div>
        </form>
        <article className="w-full h-fit flex flex-col items-center justify-center p-2 gap-4 mt-8 card-alt font-cal-sans">
          <span className="text-[20px]">You can also reach out via:</span>
          <div
            className="flex flex-row text-[17.5px] gap-x-5 gap-y-2 w-fit h-full max-h-20 items-center justify-center gap-1 flex-wrap
                      [&>*]:flex [&>*]:items-center [&>*]:justify-start [&>*]:p-1.5 
                      [&>*]:transition-background [&>*]:duration-300 [&>*]:ease-in-out
                      [&>*]:rounded-md [&>*]:cursor-pointer [&>*]:shadow-blue-700 [&>*]:bg-sky-900 [&_span]:ml-2"
          >
            <a href="" target="_blank">
              <FaGithubSquare />
              <span>Github</span>
            </a>
            <a href="" target="_blank">
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            <button
              className="w-45"
              onMouseEnter={() => {
                if (phoneNumberRef.current) {
                  phoneNumberRef.current.textContent = "Copy to clipboard";
                }
              }}
              onMouseLeave={() => {
                if (phoneNumberRef.current) {
                  phoneNumberRef.current.textContent = "+63 908-991-0403";
                }
              }}
              onClick={() => {
                handleCopy();
              }}
            >
              <FaPhoneAlt />
              <span ref={phoneNumberRef} className="text-center">
                +63 908-991-0403
              </span>
            </button>
          </div>
        </article>
      </section>
    </Element>
  );
};

export default Contact;
