var StartDate = document.getElementById('Start-Date');
var EndDate = document.getElementById('End-Date');
var Display = document.getElementById('Display');
var CalculateDate = document.getElementById('Calculate');
function DisplayHowManyDays(StartDate, EndDate) {
    var Start = new Date(StartDate.value).getTime();
    var End = new Date(EndDate.value).getTime();
    var DifferInTime = Start - End;
    var DiffResult = DifferInTime / 86400400;
    DiffResult = Math.round(DiffResult * -1);
    if (DiffResult > 30 && DiffResult <= 60) {
        Display.innerHTML = "".concat(DiffResult, " Days, \nThis is still a month away.");
    }
    else if (DiffResult > 60) {
        Display.innerHTML = "".concat(DiffResult, " Days, \nThis is still several Months away.");
    }
    else {
        Display.innerHTML = "".concat(DiffResult, " Days,\n This is in less then a month.");
    }
    // Display.innerHTML = `${DiffResult} days`
}
;
CalculateDate.addEventListener('click', function () {
    DisplayHowManyDays(StartDate, EndDate);
});
