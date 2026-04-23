using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PaymentAPI.Models
{
    public class PaymentDetail
    {
        [Key]
        public int ID { get; set; }
        [Column(TypeName="nvarchar(100)")]
        public string CardOwnerName { get; set; }=string.Empty;
        [Column(TypeName = "nvarchar(16)")]
        public string CardNumber { get; set; } =string.Empty;

        [Column(TypeName = "nvarchar(5)")]
        //  mm/yy format
        public string ExpirationDate { get; set; } =string.Empty;

        [Column(TypeName = "nvarchar(3)")]
        // cvv 3 digit code on the back of the card
        public string SecurityCode { get; set; } =string.Empty;
    }
}
