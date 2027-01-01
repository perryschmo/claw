(function () {
  var CONTACT = "contact@rev-claw.com";
  var form = document.querySelector("form[data-form]");
  if (!form) return;

  var kind = form.getAttribute("data-form");
  var status = form.querySelector("[data-status]");
  var submit = form.querySelector("button[type=submit]");
  var requestType = form.querySelector("#request-type");
  var paymentMethod = form.querySelector("#payment-method");

  function show(el, on) {
    if (!el) return;
    el.classList.toggle("hidden", !on);
  }

  function syncHelp() {
    if (kind !== "help") return;
    var type = requestType ? requestType.value : "";
    show(form.querySelector("[data-issue]"), type === "Machine issue");
    show(form.querySelector("[data-refund]"), type === "Refund request");
    var card = paymentMethod && paymentMethod.value === "Card" && type === "Refund request";
    show(form.querySelector("[data-card]"), card);
    var messageLabel = form.querySelector("[data-message-label]");
    if (messageLabel) {
      messageLabel.textContent = type === "Refund request"
        ? "What happened, and why are you asking for a refund?"
        : "What happened?";
    }
  }

  if (requestType) requestType.addEventListener("change", syncHelp);
  if (paymentMethod) paymentMethod.addEventListener("change", syncHelp);
  var last4 = form.querySelector("#card-last4");
  if (last4) {
    last4.addEventListener("input", function () {
      last4.value = last4.value.replace(/\D/g, "").slice(0, 4);
    });
  }
  syncHelp();

  function field(name) {
    return form.elements.namedItem(name);
  }

  function value(name) {
    var control = field(name);
    if (!control) return "";
    if (control.type === "checkbox") return control.checked ? "yes" : "";
    return String(control.value || "").trim();
  }

  function setStatus(text, isError, mailto) {
    status.textContent = text + " ";
    status.className = "status" + (isError ? " error" : "");
    if (mailto) {
      var link = document.createElement("a");
      link.href = mailto;
      link.textContent = "Email this request to " + CONTACT;
      status.appendChild(link);
    }
  }

  function mailtoHref(fields, subject) {
    var body = Object.keys(fields)
      .filter(function (key) { return fields[key]; })
      .map(function (key) { return key + ": " + fields[key]; })
      .join("\n");
    return "mailto:" + CONTACT + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function summary(fields) {
    if (kind === "newsletter") {
      return [
        "Please add this person to the Rev Claw revenue trend notes.",
        "Name: " + (fields.Name || "Not given"),
        "Email: " + fields.Email,
        "Venue type: " + (fields["Venue type"] || "Not given")
      ].join("\n");
    }
    if (kind === "help") {
      var lines = [
        "Machine help request from the Rev Claw site.",
        "Name: " + fields.Name,
        "Email: " + fields.Email,
        "Phone: " + (fields.Phone || "Not given"),
        "Machine or venue: " + fields["Machine or venue"],
        "Request type: " + fields["Request type"]
      ];
      if (fields.Issue) lines.push("Issue: " + fields.Issue);
      if (fields["Amount paid"]) lines.push("Amount paid: " + fields["Amount paid"]);
      if (fields["Payment method"]) lines.push("Payment method: " + fields["Payment method"]);
      if (fields["Last 4 of card"]) lines.push("Last 4 of card: " + fields["Last 4 of card"]);
      if (fields["Date of play"]) lines.push("Date of play: " + fields["Date of play"]);
      if (fields["Approximate time"]) lines.push("Approximate time: " + fields["Approximate time"]);
      lines.push("Details: " + (fields.Message || "No extra details given."));
      return lines.join("\n");
    }
    return [
      "Host request from the Rev Claw site.",
      "Name: " + fields.Name,
      "Email: " + fields.Email,
      "Business: " + fields["Business name"],
      "Venue type: " + fields["Venue type"],
      "City: " + fields.City,
      "Weekday foot traffic: " + fields["Average weekday foot traffic"],
      "Weekend foot traffic: " + fields["Average weekend foot traffic"],
      "Details: " + (fields.Message || "No extra details given.")
    ].join("\n");
  }

  function responseMessage(result) {
    if (!result || typeof result !== "object") return "";
    if (result.message) return String(result.message);
    if (result.body && result.body.message) return String(result.body.message);
    return "";
  }

  function currentKey() {
    return String(window.REV_CLAW_WEB3FORMS_KEY || "").trim();
  }

  function keyFromConfig(text) {
    var match = String(text || "").match(/REV_CLAW_WEB3FORMS_KEY\s*=\s*"([^"]*)"/);
    return match ? match[1].trim() : "";
  }

  function loadKey() {
    var key = currentKey();
    if (key) return Promise.resolve(key);
    return fetch("forms-config.js?v=3", { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) return "";
        return response.text();
      })
      .then(function (text) {
        var loaded = keyFromConfig(text);
        if (loaded) window.REV_CLAW_WEB3FORMS_KEY = loaded;
        return loaded;
      })
      .catch(function () { return ""; });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (value("botcheck")) {
      setStatus("This request was not sent. Please try again.", true);
      return;
    }

    var fields = {
      Form: form.getAttribute("data-title"),
      Name: value("name"),
      Email: value("email"),
      Phone: value("phone"),
      "Business name": value("business"),
      "Venue type": value("venue"),
      City: value("city"),
      "Average weekday foot traffic": value("weekdayTraffic"),
      "Average weekend foot traffic": value("weekendTraffic"),
      "Machine or venue": value("location"),
      "Request type": value("requestType"),
      Issue: value("issue"),
      "Amount paid": value("amount"),
      "Payment method": value("paymentMethod"),
      "Last 4 of card": value("paymentMethod") === "Card" ? value("cardLast4") : "",
      "Date of play": value("playDate"),
      "Approximate time": value("playTime"),
      Message: value("message")
    };

    if (!fields.Email || (kind !== "newsletter" && !fields.Name)) {
      setStatus(kind === "newsletter" ? "Email is required." : "Name, email, and the details below are required.", true);
      return;
    }
    if (kind === "host" && (!fields["Business name"] || !fields["Venue type"] || !fields.City)) {
      setStatus("Business name, venue type, and city are required.", true);
      return;
    }
    if (kind === "host" && (!fields["Average weekday foot traffic"] || !fields["Average weekend foot traffic"])) {
      setStatus("Average weekday and weekend foot traffic are required.", true);
      return;
    }
    if (kind === "help" && (!fields["Machine or venue"] || !fields["Request type"])) {
      setStatus("Tell us where the machine is and whether this is a machine issue or a refund request.", true);
      return;
    }
    if (kind === "help" && fields["Request type"] === "Machine issue" && !fields.Issue) {
      setStatus("Choose what is wrong with the machine.", true);
      return;
    }
    if (kind === "help" && fields["Request type"] === "Refund request") {
      if (!fields["Amount paid"] || !fields["Payment method"] || !fields["Date of play"] || !fields["Approximate time"]) {
        setStatus("Refund requests need the amount, payment method, date, and approximate time.", true);
        return;
      }
      if (fields["Payment method"] === "Card" && !/^\d{4}$/.test(fields["Last 4 of card"])) {
        setStatus("Enter the last 4 digits of the card used for this play.", true);
        return;
      }
      if (!fields.Message) {
        setStatus("Tell us what happened and why you are asking for a refund.", true);
        return;
      }
    }

    var subject = form.getAttribute("data-subject");
    var fallback = mailtoHref(fields, subject);

    submit.disabled = true;
    setStatus("Sending…", false);

    loadKey().then(function (key) {
      if (!key) {
        submit.disabled = false;
        setStatus("The form settings did not load, so nothing was delivered yet. Reload the page and try again, or email the request.", true, fallback);
        return;
      }

      var payload = new FormData();
      payload.append("access_key", key);
      payload.append("subject", subject);
      payload.append("from_name", fields.Name || "Rev Claw visitor");
      payload.append("email", fields.Email);
      payload.append("replyto", fields.Email);
      payload.append("name", fields.Name || fields.Email);
      payload.append("message", summary(fields));
      Object.keys(fields).forEach(function (label) {
        if (fields[label]) payload.append(label, fields[label]);
      });

      return fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload
      })
        .then(function (response) {
          return response.json().catch(function () { return {}; }).then(function (result) {
            var message = responseMessage(result);
            if (!response.ok || result.success !== true) {
              throw new Error(message || "not delivered");
            }
            if (/spam|not sent|not delivered|insert your actual/i.test(message)) {
              throw new Error(message);
            }
            form.reset();
            syncHelp();
            setStatus(form.getAttribute("data-success"), false);
          });
        })
        .catch(function (error) {
          submit.disabled = false;
          var detail = error && error.message && error.message !== "not delivered" && error.message !== "Failed to fetch"
            ? " " + error.message
            : "";
          setStatus("The form did not go through, so nothing was delivered yet." + detail + " You can email the request instead, or try again.", true, fallback);
        });
    });
  });
})();
