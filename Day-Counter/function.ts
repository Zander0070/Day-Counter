const StartDate = document.getElementById('Start-Date') as HTMLInputElement;
const EndDate = document.getElementById('End-Date') as HTMLInputElement;
const Display = document.getElementById('Display') as HTMLHeadElement;
const CalculateDate = document.getElementById('Calculate') as HTMLButtonElement;

function DisplayHowManyDays(StartDate : HTMLInputElement, EndDate : HTMLInputElement){
    let Start = new Date(StartDate.value).getTime();
    let End = new Date (EndDate.value).getTime();
    let DifferInTime = Start - End;
    let DiffResult = DifferInTime/ 86_400_400;
    DiffResult = Math.round(DiffResult * -1);

    if (DiffResult > 30 && DiffResult <= 60 ){
        Display.innerHTML = `${DiffResult} Days, \nThis is still a month away.`
    } else if (DiffResult > 60){
        Display.innerHTML = `${DiffResult} Days, \nThis is still several Months away.`
    } else{
        Display.innerHTML = `${DiffResult} Days,\n This is in less then a month.`
    }

    // Display.innerHTML = `${DiffResult} days`


};

CalculateDate.addEventListener('click',()=>{
    DisplayHowManyDays(StartDate,EndDate);
});