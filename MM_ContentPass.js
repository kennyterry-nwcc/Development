(function(){
window.addEventListener('load', function(){
	var sourceControlId = 121497361, /** ID OF THE SENDER CONTROL **/
	targetControlId = 121498330, /** ID OF THE RECEIVER CONTROL **/


	sourceControlInstance = loader.getEngine().getDocument().getElementById(sourceControlId),
	targetControlInstance = loader.getEngine().getDocument().getElementById(targetControlId);


	sourceControlInstance.on('value-change', function(){
		targetControlInstance.setValue( sourceControlInstance.getValue() );
	});


	targetControlInstance.setValue( sourceControlInstance.getValue() );
});
})();
