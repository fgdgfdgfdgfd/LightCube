var group = "%luckperms_has_permission_group.sub%";
 
function check_group() 
{
 
    if (group === "no") 
   {
       return "";
   }
   else 
   {
       return "§6§l✓ ";
   }
}
check_group();