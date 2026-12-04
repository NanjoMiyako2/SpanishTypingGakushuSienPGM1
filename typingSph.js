

let lessons = [];

const input1 = document.getElementById('jsonInput');

input1.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      lessons = data;
    } catch (err) {
      output.textContent = 'JSONの読み込みに失敗しました: ' + err.message;
    }

    // 同じファイルを再選択できるようにリセット
    // e.target.value = '';
  });
  
  
var lesIdx = -1;  
function DrawTranslation(str1){

	translationElem = document.getElementById("translation");
	translationElem.innerHTML = str1;
	
}

const DISPLAY = 1;
const HIDDEN = 2;

var DispOrHiddenArray1 = [];
var currentIdx = 0;


function InitDispOrHiddenArray(goalText1){

	DispOrHiddenArray1 = []
	for(var i2 = 0; i2 < goalText1.length; i2++){
		DispOrHiddenArray1.push(HIDDEN);
	}
	
	for(var i2 = 0; i2 < goalText1.length; i2++){
		if(i2 == 0 || goalText1[i2-1] == " "){
			var len1 = 0;
			
			for(var i3=i2; i3<goalText1.length; i3++){
				ch1 = goalText1[i3];
				if(ch1 == " "){
					break;
				}else if(i3 == i2 + 2){
					break;
				}
			}
			
			len1 = i3 - i2;
			
			for(var j=0; j<=len1; j++){
				DispOrHiddenArray1[i2+j] = DISPLAY;
			}
			
		}else if(goalText1[i2] == " "){
			DispOrHiddenArray1[i2] = DISPLAY;
			
		}
	}
	
	
}


function GetCurrentDispHead(goalText1, DispOrHiddenArray1){
	currentIdx = 0;
	
	for(var i5=0; i5 < goalText1.length; i5++){
		val1 = DispOrHiddenArray1[i5]
		
		if(val1 == HIDDEN){
			//alert(i5);
			return i5;
			
		}else{
			//alert("Disp");
		}
	}
	return i5;
	
}
function DrawTargetText(goalText1, DispOrHiddenArray1){

	var OutputStr="";
	
	for(var i4=0; i4<goalText1.length; i4++){
		if(DispOrHiddenArray1[i4] == DISPLAY){
			OutputStr += goalText1[i4];
		}else{
			OutputStr += "_";
		}
	}
	
	targetTextElem = document.getElementById("targetText");
	targetTextElem.innerHTML = OutputStr;
	
}

function DrawWordList(words1){

	str1 = ""
	for(i6=0; i6<words1.length; i6++){
		str1 += words1[i6].word + ":" + words1[i6].meaning
		str1 += "<br>"
	}
	
	wordsElem = document.getElementById("wordList");
	wordsElem.innerHTML = str1;
}

function goNextLes(){
	lesIdx++;
	if(lessons.length > lesIdx){
		DrawTranslation(lessons[lesIdx].ja);
		InitDispOrHiddenArray(lessons[lesIdx].es);
		DrawTargetText(lessons[lesIdx].es, DispOrHiddenArray1);
	}else{
		alert('最後の問題です');
		lesIdx = lessons.length-1;
		return;
	}
	

}

function cutAccent(ch1){
	switch (ch1){
		case 'á':
			return 'a'
		case 'é':
			return 'e'
		case 'í':
			return 'i'
		case 'ó':
			return 'o'
		case 'ú':
			return 'u'
	}
	
	return ch1;
}


function equalAccent(ch1, ch2){

	ch3 = cutAccent(ch1);
	ch4 = cutAccent(ch2);
	
	if(ch3 == ch4){
		return true
	}
	return false;
}



document.addEventListener("keydown", (e) => {
  ch1 = e.key;
  
  //alert(ch1);
  
  currentIdx = GetCurrentDispHead(lessons[lesIdx].es, DispOrHiddenArray1);
  
  //alert(lessons[lesIdx].es[currentIdx]);
  
  if(equalAccent(ch1, lessons[lesIdx].es[currentIdx])){
  	DispOrHiddenArray1[currentIdx] = DISPLAY;
  	
  }else if(ch1 == '1'){
   	DispOrHiddenArray1[currentIdx] = DISPLAY; 
  }else if(ch1 == '2'){
  	DrawWordList(lessons[lesIdx].words);
  	
  }else if(ch1 == '3'){
  	ch1 = 'ñ'
  	
  	if(equalAccent(ch1, lessons[lesIdx].es[currentIdx])){
  		DispOrHiddenArray1[currentIdx] = DISPLAY;
  	}
  }
	
  DrawTargetText(lessons[lesIdx].es, DispOrHiddenArray1);
	  
});

