(function() {
  var experience = document.getElementById('experience-years');
  var start = experience.getAttribute('data-start').split('-');
  var today = new Date();
  var years = today.getFullYear() - Number(start[0]);

  if (today.getMonth() + 1 < Number(start[1])) {
    years -= 1;
  }

  experience.textContent = Math.max(0, years) + '+';
})();

// This is what changes body from hidden
(function($) {

  $(document.body).fadeIn(1200);

})(jQuery);
$(document).ready(function() {
   
    $('a[href=#top]').click(function(){
        $('html, body').animate({scrollTop:0}, 'slow');
        return false;
    });

});