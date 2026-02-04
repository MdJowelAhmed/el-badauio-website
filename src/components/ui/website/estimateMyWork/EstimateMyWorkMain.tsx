"use client";

import * as React from "react";
import Container from "@/components/layout/Container";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "react-hot-toast";
import { imageUrl } from "@/redux/api/baseApi";
import { useCreateEstimateMutation } from "@/redux/apiSlices/projectSlice";
import StepHeader from "./components/StepHeader";
import Step1Categories from "./steps/Step1Categories";
import Step5Ready from "./steps/Step5Ready";
import {
  useGetAllCategoriesQuery,
  useGetQuestionsByCategoryQuery,
} from "@/redux/apiSlices/categorySlice";
import { useRouter } from "next/navigation";

const EstimateMyWorkMain = () => {
  const [step, setStep] = React.useState(1);
  const [categoryId, setCategoryId] = React.useState<string | null>(null);

  const [answers, setAnswers] = React.useState<Record<string, any>>({});
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [postalCode, setPostalCode] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [agree, setAgree] = React.useState(true);
  const router = useRouter();

  const [createEstimate, { isLoading: isCreating }] =
    useCreateEstimateMutation();

  const { data: getAllCategories } = useGetAllCategoriesQuery(undefined);
  const { data: getQsByCategory, isLoading: isLoadingQsByCategory } =
    useGetQuestionsByCategoryQuery(categoryId ?? "", { skip: !categoryId });

  const allCategories = Array.isArray(getAllCategories?.data)
    ? getAllCategories.data
    : Array.isArray(getAllCategories)
    ? getAllCategories
    : [];

  const categoriesMapped = allCategories.map((c: any) => ({
    id: String(
      c?.id ?? c?._id ?? c?.uuid ?? c?.slug ?? c?.name ?? c?.title ?? ""
    ),
    title: String(c?.title ?? c?.name ?? ""),
    image:
      c?.image ??
      c?.imageUrl ??
      c?.photo ??
      c?.icon ??
      c?.thumbnail ??
      undefined,
  }));

  const questions = Array.isArray(getQsByCategory?.data)
    ? getQsByCategory.data
    : Array.isArray(getQsByCategory)
    ? getQsByCategory
    : [];

  const totalSteps = 1 + questions.length + 1;

  const next = () => {
    const error = validateStep();
    if (error) {
      toast.error(error);
      return;
    }
    setStep((s) => Math.min(totalSteps, s + 1));
  };
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const toggleMulti = (qid: string, oid: string) => {
    setAnswers((prev) => {
      const prevArr = Array.isArray(prev[qid]) ? prev[qid] : [];
      const exists = prevArr.includes(oid);
      const nextArr = exists
        ? prevArr.filter((x: string) => x !== oid)
        : [...prevArr, oid];
      return { ...prev, [qid]: nextArr };
    });
  };
  const selectSingle = (qid: string, oid: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: oid }));
  };
  const inputAnswer = (qid: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  const selectedCategory = categoriesMapped.find(
    (c: any) => c?.id === categoryId
  );

  const validateStep = (): string | null => {
    if (step === 1) {
      if (!categoryId) return "Please select a category to continue.";
      return null;
    }
    if (step >= 2 && step <= 1 + questions.length) {
      const currQ = questions[step - 2];
      if (currQ) {
        const qid = String(currQ?._id ?? currQ?.id ?? "");
        if (currQ.questionType === "MULTIPLE_CHOICE") {
          const arr = (answers as any)[qid];
          const hasOptions =
            Array.isArray(currQ.options) && currQ.options.length > 0;
          if (hasOptions && !(Array.isArray(arr) && arr.length > 0)) {
            return "Select at least one option.";
          }
        } else if (currQ.questionType === "SINGLE_CHOICE") {
          const val = (answers as any)[qid];
          if (!val) return "Please select an option.";
        } else if (currQ.questionType === "IMAGE_NAME") {
          const val = (answers as any)[qid];
          if (!val) return "Please select an image option.";
        } else {
          const val = (answers as any)[qid];
          if (!(typeof val === "string" && val.trim().length > 0)) {
            return "Please provide a value.";
          }
        }
      }
      return null;
    }
    return null;
  };

  const validateFinalSubmit = (): string | null => {
    if (!firstName.trim()) return "Please enter your first name.";
    if (!lastName.trim()) return "Please enter your last name.";
    if (!email.trim() || !email.includes("@"))
      return "Please enter a valid email.";
    if (!agree) return "You must agree to the data protection policy.";
    if (!categoryId) return "Category is missing.";
    return null;
  };

  const submitEstimate = async () => {
    const err = validateFinalSubmit();
    if (err) {
      toast.error(err);
      return;
    }
    const qs = questions
      .map((q: any) => {
        const qid = String(q?._id ?? q?.id ?? "");
        if (q?.questionType === "MULTIPLE_CHOICE") {
          const arr = Array.isArray((answers as any)[qid])
            ? (answers as any)[qid]
            : [];
          if (arr.length > 0)
            return {
              questionId: qid,
              optionIds: arr.map((x: any) => String(x)),
            };
          return null;
        }
        if (
          q?.questionType === "SINGLE_CHOICE" ||
          q?.questionType === "IMAGE_NAME"
        ) {
          const val = (answers as any)[qid];
          if (val) return { questionId: qid, optionIds: [String(val)] };
          return null;
        }

        // Handle text/number inputs
        const val = (answers as any)[qid];
        if (val) {
          const isNum = !isNaN(Number(val)) && val.trim() !== "";
          return {
            questionId: qid,
            value: isNum ? Number(val) : val,
          };
        }
        return null;
      })
      .filter(Boolean);

    const payload = {
      firstName,
      lastName,
      email,
      phone,
      postalCode: Number(postalCode),
      categoryId: String(categoryId),
      // subcategories removed
      questions: qs,
    };
    try {
      const res = await createEstimate(payload).unwrap();
      if (res?.success) {
        toast.success(res?.message || "Estimation générée avec succès", {
          duration: 4000,
        });
        router.push("/profile?tab=my-projects");
      }
      console.log("Estimate response", res);
    } catch (e: any) {
      toast.error(
        String(e?.data?.message ?? e?.message ?? "Failed to create estimate")
      );
    }
  };

  return (
    <section className="py-14">
      <Container>
        {step <= totalSteps - 1 && (
          <StepHeader
            step={step}
            title={
              step === 1
                ? "Select a category"
                : String(questions[step - 2]?.questionText ?? "")
            }
            totalSteps={totalSteps}
          />
        )}

        {/* Step content */}
        {step === 1 && (
          <div
            key="step-1"
            className="rounded-2xl bg-white/70 backdrop-blur-md ring-1 ring-black/5 p-6"
          >
            <Step1Categories
              categories={categoriesMapped}
              selectedId={categoryId}
              onSelect={(id) => React.startTransition(() => setCategoryId(id))}
            />
          </div>
        )}

        {step >= 2 && step <= 1 + questions.length && (
          <div
            key={`step-${step}`}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="rounded-2xl bg-white/70 backdrop-blur-md ring-1 ring-black/5 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-gray-900">
                    Selected Category
                  </div>
                </div>
                <div className="rounded-xl ring-1 ring-black/5 bg-white px-4 py-3 space-y-3">
                  <div className="text-sm text-[#2c8fc9] font-medium">
                    {String(selectedCategory?.title ?? "Not selected")}
                  </div>
                  {selectedCategory?.image && (
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
                      <img
                        src={`${imageUrl.replace(/\/$/, "")}${
                          selectedCategory.image.startsWith("/") ? "" : "/"
                        }${selectedCategory.image}`}
                        alt={selectedCategory.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-white/70 backdrop-blur-md ring-1 ring-black/5 p-6">
              {isLoadingQsByCategory ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-10 rounded-xl bg-gray-200" />
                  <div className="h-10 rounded-xl bg-gray-200" />
                  <div className="h-10 rounded-xl bg-gray-200" />
                </div>
              ) : (
                <div className="space-y-3">
                  {questions[step - 2]?.questionType === "MULTIPLE_CHOICE" &&
                    (Array.isArray(questions[step - 2]?.options)
                      ? questions[step - 2].options
                      : []
                    ).map((opt: any) => {
                      const qid = String(questions[step - 2]?._id);
                      const selected = Array.isArray(answers[qid])
                        ? answers[qid].includes(String(opt?._id))
                        : false;
                      return (
                        <label
                          key={opt?._id}
                          className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 cursor-pointer transition-all duration-200 ring-1 ${
                            selected
                              ? "bg-[#2c8fc9]/10 ring-[#2c8fc9]"
                              : "bg-white ring-black/5 hover:ring-[#2c8fc9]/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() =>
                                toggleMulti(qid, String(opt?._id))
                              }
                              className="h-4 w-4 text-[#2c8fc9]"
                            />
                            <span className="text-sm text-gray-800">
                              {String(opt?.optionText ?? "")}
                            </span>
                          </div>
                          {typeof opt?.priceModifierValue === "number" && (
                            <span className="text-xs font-medium text-[#2c8fc9]">
                              +{opt.priceModifierValue}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  {questions[step - 2]?.questionType === "SINGLE_CHOICE" &&
                    (Array.isArray(questions[step - 2]?.options)
                      ? questions[step - 2].options
                      : []
                    ).map((opt: any) => {
                      const qid = String(questions[step - 2]?._id);
                      const selected =
                        String(answers[qid] ?? "") === String(opt?._id);
                      return (
                        <label
                          key={opt?._id}
                          className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 cursor-pointer transition-all duration-200 ring-1 ${
                            selected
                              ? "bg-[#2c8fc9]/10 ring-[#2c8fc9]"
                              : "bg-white ring-black/5 hover:ring-[#2c8fc9]/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name={`q-${qid}`}
                              checked={selected}
                              onChange={() =>
                                selectSingle(qid, String(opt?._id))
                              }
                              className="h-4 w-4 text-[#2c8fc9]"
                            />
                            <span className="text-sm text-gray-800">
                              {String(opt?.optionText ?? "")}
                            </span>
                          </div>
                          {typeof opt?.priceModifierValue === "number" && (
                            <span className="text-xs font-medium text-[#2c8fc9]">
                              +{opt.priceModifierValue}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  {questions[step - 2]?.questionType === "IMAGE_NAME" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {(Array.isArray(questions[step - 2]?.options)
                        ? questions[step - 2].options
                        : []
                      ).map((opt: any) => {
                        const qid = String(questions[step - 2]?._id);
                        const selected =
                          String(answers[qid] ?? "") === String(opt?._id);
                        const raw = String(opt?.optionImage ?? "");
                        const base = imageUrl.replace(/\/$/, "");
                        const path = raw.startsWith("/") ? raw : `/${raw}`;
                        const src = `${base}${path}`;
                        return (
                          <label
                            key={opt?._id}
                            className={`group rounded-xl overflow-hidden ring-1 transition-all duration-200 cursor-pointer ${
                              selected
                                ? "bg-[#2c8fc9]/10 ring-[#2c8fc9]"
                                : "bg-white ring-black/5 hover:ring-[#2c8fc9]/40"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`q-${qid}`}
                              checked={selected}
                              onChange={() =>
                                selectSingle(qid, String(opt?._id))
                              }
                              className="sr-only"
                            />
                            <div className="aspect-4/3 w-full overflow-hidden">
                              <img
                                src={src}
                                alt={String(opt?.optionText ?? "")}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="px-3 py-2 flex items-center justify-between">
                              <span className="text-sm text-gray-800">
                                {String(opt?.optionText ?? "")}
                              </span>
                              {typeof opt?.priceModifierValue === "number" && (
                                <span className="text-xs font-medium text-[#2c8fc9]">
                                  +{opt.priceModifierValue}
                                </span>
                              )}
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  )}
                  {questions[step - 2] &&
                    questions[step - 2]?.questionType !== "MULTIPLE_CHOICE" &&
                    questions[step - 2]?.questionType !== "SINGLE_CHOICE" &&
                    questions[step - 2]?.questionType !== "IMAGE_NAME" && (
                      <input
                        className="w-full rounded-xl ring-1 ring-black/5 bg-white px-4 py-3 text-sm outline-none focus:ring-[#2c8fc9]"
                        value={String(
                          answers[String(questions[step - 2]?._id)] ?? ""
                        )}
                        onChange={(e) =>
                          inputAnswer(
                            String(questions[step - 2]?._id),
                            e.target.value
                          )
                        }
                      />
                    )}
                </div>
              )}
            </div>
          </div>
        )}

        {step === totalSteps && (
          <div key="step-final">
            <Step5Ready
              firstName={firstName}
              setFirstName={setFirstName}
              lastName={lastName}
              setLastName={setLastName}
              email={email}
              setEmail={setEmail}
              postalCode={postalCode}
              setPostalCode={setPostalCode}
              phone={phone}
              setPhone={setPhone}
              agree={agree}
              setAgree={setAgree}
            />
          </div>
        )}

        {/* Navigation */}
        {step <= totalSteps - 1 ? (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full ring-1 ring-black/5 bg-white text-gray-800 hover:ring-[#2c8fc9]/40 shadow-sm disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center cursor-pointer gap-2 px-6 py-3 rounded-full bg-[#F22542] text-white shadow-sm hover:opacity-95"
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="mt-10 flex items-center justify-center">
            <button
              type="button"
              className="px-8 py-3 rounded-md cursor-pointer bg-[#2941A1] text-white hover:bg-[#2941A1]/90 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={isCreating}
              onClick={submitEstimate}
            >
              {isCreating ? "Submitting..." : "See My Estimation"}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
};

export default EstimateMyWorkMain;
