const Age = (e) => {
    e.preventDefault();
    const d1 = document.getElementById("Date").value;
    const m1 = document.getElementById("Month").value;
    const y1 = document.getElementById("Year").value;

    let today = new Date();
    let d2 = today.getDate();
    let m2 = 1 + today.getMonth();
    let y2 = today.getFullYear();
    const Month = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    if (d1 === "" || m1 === "" || y1 === "") {
        document.getElementById('Result').innerHTML =
            `Please Enter Your Date Month Year`;
        return;
    } else if (d1 > 31) {
        document.getElementById('Result').innerHTML =
            `Please add correct date`;
        return;
    } else if (m1 > 12) {
        document.getElementById('Result').innerHTML =
            `Please add correct Month`;
        return;
    } else if (y1 > y2) {
        document.getElementById('Result').innerHTML = `You are not alive 😅`;
        return;
    }

    let enteredDate = new Date(y1, m1 - 1, d1);
    if (enteredDate > today) {
        document.getElementById('Result').innerHTML = `You are not alive 😅`;
        return;
    }

    if (d1 > d2) {
        d2 = d2 + Month[m2 - 1];
        m2 = m2 - 1;
    }
    if (m1 > m2) {
        m2 = m2 + 12;
        y2 = y2 - 1;
    }

    let d = d2 - d1;
    let m = m2 - m1;
    let y = y2 - y1;

    document.getElementById('Result').innerHTML =
        `Your Age is ${y} Years ${m} Months ${d} Days`;
};
