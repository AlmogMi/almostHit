using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;
using System.Web;
using System.Web.Http;

namespace AM_AlmostHit.Controllers.Example
{
    public class FilesController : ApiController
    {

        // GET: api/Files/5
        public byte[] Get(string fileName)
        {
            return  BL.ExampleManager.GetFile(fileName);          
        }

        [HttpGet]
        public HttpResponseMessage Download(string fileName)
        {
            HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.OK);

            byte[] res = BL.ExampleManager.GetFile(fileName);

            response.Content = new ByteArrayContent(res);
            response.Content.Headers.ContentDisposition = new ContentDispositionHeaderValue("attachment");
            response.Content.Headers.ContentDisposition.FileName = fileName;
            response.Content.Headers.ContentLength = res.LongLength;
            response.Content.Headers.ContentType = new MediaTypeHeaderValue(MimeMapping.GetMimeMapping(fileName));
            return response;

        }

        // POST: api/Files
        public async Task<bool> Post()
        {
            HttpRequestMessage request = this.Request;

            if (!request.Content.IsMimeMultipartContent())
            {
                throw new HttpResponseException(HttpStatusCode.UnsupportedMediaType);
            }

            MultipartMemoryStreamProvider provider = await request.Content.ReadAsMultipartAsync();
            foreach(HttpContent fileContent in provider.Contents)
            {
                string fileName = fileContent.Headers.ContentDisposition.FileName.Trim('\"');
                string fileType = Path.GetExtension(fileName).Trim('.');

                Byte[] fileContentByteArray = await fileContent.ReadAsByteArrayAsync();
                Stream fileContentStream = await fileContent.ReadAsStreamAsync();
                fileContentStream.Position = 0;

                //bool uploadSuccess = await BL.ExampleManager.UploadFile(fileName, fileType, fileContentStream);
                //bool saveInDB = BL.ExampleManager.SaveInDB(fileName, fileContentByteArray);
                bool saveSuccess = await BL.ExampleManager.SaveFile(fileName, fileContentStream);

            }
            return true;

        }



    }
}
