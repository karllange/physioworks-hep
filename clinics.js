// Clinic contact details shown in the patient view footer and on the printed handout.
// Public business information only (never patient data). Leave a field empty to hide it.
// Keys match the clinic <select> values in index.html.
(function (root) {
  root.PW_CLINICS = {
    Silverdale: { name: "Silverdale Clinic", address: "", phone: "(360) 516-1210", hours: "" },
    Kent: { name: "Kent Clinic", address: "", phone: "(253) 850-9780", hours: "" }
  };

  // Returns { name, phone, tel, lines[] } for a clinic key, with empty fields left out.
  // lines[] holds address and hours; the phone is returned separately so pages can link it.
  root.pwClinicContact = function (key) {
    var clinic = (root.PW_CLINICS || {})[key] || { name: (key || "PhysioWorks") + " Clinic" };
    var phone = clinic.phone && String(clinic.phone).trim() ? String(clinic.phone).trim() : "";
    var digits = phone.replace(/[^0-9]/g, "");
    var lines = [clinic.address, clinic.hours].filter(function (v) { return v && String(v).trim(); });
    return { name: clinic.name, phone: phone, tel: digits ? "+1" + digits.slice(-10) : "", lines: lines };
  };
})(window);
