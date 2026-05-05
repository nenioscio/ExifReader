/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import {expect} from 'chai';
import {getDataView} from './test-utils';
import ImageHeaderXmp from '../../src/image-header-xmp';

describe('image-header-xmp', () => {
    it('should handle empty input', () => {
        expect(ImageHeaderXmp.isXmpFile(undefined)).to.be.false;
    });

    it('should recognize a XMP file', () => {
        expect(ImageHeaderXmp.isXmpFile(getDataView('<x:xmpmeta xmlns:x="adobe:ns:meta/">'))).to.be.true;
    });

    it('should not recognize something else as a XMP file', () => {
        expect(ImageHeaderXmp.isXmpFile(getDataView('RIFF'))).to.be.false;
    });

    it('should find XMP offsets', () => {
        const dataView = getDataView('<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="XMP Core 5.5.0"> <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">  <rdf:Description rdf:about=""/> </rdf:RDF></x:xmpmeta> ');
        const offsets = ImageHeaderXmp.findXmpOffsets(dataView);
        expect(offsets).to.deep.equal({
            xmpChunks: [
                {
                    dataOffset: 0,
                    length: 183,
                }
            ]
        });
    });

    it('should return empty offsets if XMP end tag is not found', () => {
        const dataView = getDataView('<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="XMP Core 5.5.0"> <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">  <rdf:Description rdf:about=""/> </rdf:RDF></x:xmpmeta');
        const offsets = ImageHeaderXmp.findXmpOffsets(dataView);
        expect(offsets).to.deep.equal({});
    });
});
