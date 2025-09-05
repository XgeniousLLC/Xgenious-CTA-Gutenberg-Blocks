import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, InspectorControls, ColorPalette, MediaUpload } from '@wordpress/block-editor';
import { registerBlockType } from '@wordpress/blocks';
import { 
    TextControl, 
    PanelBody, 
    ToggleControl, 
    Button, 
    RangeControl,
    SelectControl,
    GradientPicker 
} from '@wordpress/components';
import './style.scss';
import './editor.scss';

registerBlockType('xgenious/cta-testimonial', {
    edit: ({ attributes, setAttributes }) => {
        const {
            testimonialQuote,
            authorName,
            authorTitle,
            authorImage,
            showAuthorImage,
            quoteColor,
            authorColor,
            backgroundColor,
            backgroundGradient,
            useGradient,
            quoteFontSize,
            authorFontSize,
            borderRadius,
            padding,
            showQuoteIcon,
            quoteIcon,
            ctaText,
            ctaUrl,
            showCTA,
            ctaColor,
            ctaBackgroundColor,
            ctaBorderRadius,
            alignment
        } = attributes;

        const blockProps = useBlockProps({
            className: `xgcta-testimonial xgcta-testimonial-${alignment}`,
            style: {
                background: useGradient ? backgroundGradient : backgroundColor,
                borderRadius: `${borderRadius}px`,
                padding: `${padding}px`,
            }
        });

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Content Settings', 'xgcta')} initialOpen={true}>
                        <TextControl
                            label={__('Testimonial Quote', 'xgcta')}
                            value={testimonialQuote}
                            onChange={(value) => setAttributes({ testimonialQuote: value })}
                            placeholder={__('Enter testimonial quote...', 'xgcta')}
                        />
                        <TextControl
                            label={__('Author Name', 'xgcta')}
                            value={authorName}
                            onChange={(value) => setAttributes({ authorName: value })}
                            placeholder={__('Enter author name...', 'xgcta')}
                        />
                        <TextControl
                            label={__('Author Title', 'xgcta')}
                            value={authorTitle}
                            onChange={(value) => setAttributes({ authorTitle: value })}
                            placeholder={__('Enter author title...', 'xgcta')}
                        />
                        <ToggleControl
                            label={__('Show Author Image', 'xgcta')}
                            checked={showAuthorImage}
                            onChange={(value) => setAttributes({ showAuthorImage: value })}
                        />
                        {showAuthorImage && (
                            <MediaUpload
                                onSelect={(media) => setAttributes({ authorImage: media.url })}
                                allowedTypes={['image']}
                                value={authorImage}
                                render={({ open }) => (
                                    <Button 
                                        onClick={open} 
                                        variant={authorImage ? 'secondary' : 'primary'}
                                    >
                                        {authorImage ? __('Change Image', 'xgcta') : __('Select Image', 'xgcta')}
                                    </Button>
                                )}
                            />
                        )}
                        <ToggleControl
                            label={__('Show Quote Icon', 'xgcta')}
                            checked={showQuoteIcon}
                            onChange={(value) => setAttributes({ showQuoteIcon: value })}
                        />
                        {showQuoteIcon && (
                            <TextControl
                                label={__('Quote Icon', 'xgcta')}
                                value={quoteIcon}
                                onChange={(value) => setAttributes({ quoteIcon: value })}
                                placeholder="💬"
                            />
                        )}
                    </PanelBody>

                    <PanelBody title={__('CTA Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Show CTA Button', 'xgcta')}
                            checked={showCTA}
                            onChange={(value) => setAttributes({ showCTA: value })}
                        />
                        {showCTA && (
                            <>
                                <TextControl
                                    label={__('CTA Text', 'xgcta')}
                                    value={ctaText}
                                    onChange={(value) => setAttributes({ ctaText: value })}
                                    placeholder={__('Get Started', 'xgcta')}
                                />
                                <TextControl
                                    label={__('CTA URL', 'xgcta')}
                                    value={ctaUrl}
                                    onChange={(value) => setAttributes({ ctaUrl: value })}
                                    placeholder="https://"
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Style Settings', 'xgcta')} initialOpen={false}>
                        <SelectControl
                            label={__('Alignment', 'xgcta')}
                            value={alignment}
                            onChange={(value) => setAttributes({ alignment: value })}
                            options={[
                                { label: __('Left', 'xgcta'), value: 'left' },
                                { label: __('Center', 'xgcta'), value: 'center' },
                                { label: __('Right', 'xgcta'), value: 'right' }
                            ]}
                        />
                        <RangeControl
                            label={__('Quote Font Size', 'xgcta')}
                            value={quoteFontSize}
                            onChange={(value) => setAttributes({ quoteFontSize: value })}
                            min={12}
                            max={48}
                        />
                        <RangeControl
                            label={__('Author Font Size', 'xgcta')}
                            value={authorFontSize}
                            onChange={(value) => setAttributes({ authorFontSize: value })}
                            min={10}
                            max={24}
                        />
                        <RangeControl
                            label={__('Border Radius', 'xgcta')}
                            value={borderRadius}
                            onChange={(value) => setAttributes({ borderRadius: value })}
                            min={0}
                            max={50}
                        />
                        <RangeControl
                            label={__('Padding', 'xgcta')}
                            value={padding}
                            onChange={(value) => setAttributes({ padding: value })}
                            min={10}
                            max={100}
                        />
                    </PanelBody>

                    <PanelBody title={__('Color Settings', 'xgcta')} initialOpen={false}>
                        <p><strong>{__('Quote Color', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={quoteColor}
                            onChange={(value) => setAttributes({ quoteColor: value })}
                        />
                        <p><strong>{__('Author Color', 'xgcta')}</strong></p>
                        <ColorPalette
                            value={authorColor}
                            onChange={(value) => setAttributes({ authorColor: value })}
                        />
                        {showCTA && (
                            <>
                                <p><strong>{__('CTA Text Color', 'xgcta')}</strong></p>
                                <ColorPalette
                                    value={ctaColor}
                                    onChange={(value) => setAttributes({ ctaColor: value })}
                                />
                                <p><strong>{__('CTA Background Color', 'xgcta')}</strong></p>
                                <ColorPalette
                                    value={ctaBackgroundColor}
                                    onChange={(value) => setAttributes({ ctaBackgroundColor: value })}
                                />
                                <RangeControl
                                    label={__('CTA Border Radius', 'xgcta')}
                                    value={ctaBorderRadius}
                                    onChange={(value) => setAttributes({ ctaBorderRadius: value })}
                                    min={0}
                                    max={50}
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Background Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Use Gradient Background', 'xgcta')}
                            checked={useGradient}
                            onChange={(value) => setAttributes({ useGradient: value })}
                        />
                        {useGradient ? (
                            <>
                                <p><strong>{__('Background Gradient', 'xgcta')}</strong></p>
                                <GradientPicker
                                    value={backgroundGradient}
                                    onChange={(value) => setAttributes({ backgroundGradient: value })}
                                />
                            </>
                        ) : (
                            <>
                                <p><strong>{__('Background Color', 'xgcta')}</strong></p>
                                <ColorPalette
                                    value={backgroundColor}
                                    onChange={(value) => setAttributes({ backgroundColor: value })}
                                />
                            </>
                        )}
                    </PanelBody>
                </InspectorControls>

                <div {...blockProps}>
                    <div className="xgcta-testimonial-content">
                        {showQuoteIcon && (
                            <div className="xgcta-testimonial-icon" style={{ fontSize: '24px', marginBottom: '10px' }}>
                                {quoteIcon}
                            </div>
                        )}
                        <RichText
                            tagName="blockquote"
                            className="xgcta-testimonial-quote"
                            value={testimonialQuote}
                            onChange={(value) => setAttributes({ testimonialQuote: value })}
                            placeholder={__('Enter testimonial quote...', 'xgcta')}
                            style={{
                                color: quoteColor,
                                fontSize: `${quoteFontSize}px`,
                                fontStyle: 'italic',
                                margin: '0 0 20px 0'
                            }}
                        />
                        <div className="xgcta-testimonial-author" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            {showAuthorImage && authorImage && (
                                <img 
                                    src={authorImage} 
                                    alt={authorName}
                                    className="xgcta-testimonial-avatar"
                                    style={{ 
                                        width: '50px', 
                                        height: '50px', 
                                        borderRadius: '50%',
                                        objectFit: 'cover'
                                    }}
                                />
                            )}
                            <div className="xgcta-testimonial-author-info">
                                <RichText
                                    tagName="p"
                                    className="xgcta-testimonial-author-name"
                                    value={authorName}
                                    onChange={(value) => setAttributes({ authorName: value })}
                                    placeholder={__('Author Name', 'xgcta')}
                                    style={{
                                        color: authorColor,
                                        fontSize: `${authorFontSize}px`,
                                        fontWeight: 'bold',
                                        margin: '0'
                                    }}
                                />
                                {authorTitle && (
                                    <RichText
                                        tagName="p"
                                        className="xgcta-testimonial-author-title"
                                        value={authorTitle}
                                        onChange={(value) => setAttributes({ authorTitle: value })}
                                        placeholder={__('Author Title', 'xgcta')}
                                        style={{
                                            color: authorColor,
                                            fontSize: `${authorFontSize - 2}px`,
                                            margin: '0',
                                            opacity: 0.8
                                        }}
                                    />
                                )}
                            </div>
                        </div>
                        {showCTA && (
                            <div className="xgcta-testimonial-cta" style={{ marginTop: '20px' }}>
                                <RichText
                                    tagName="a"
                                    className="xgcta-testimonial-cta-button"
                                    value={ctaText}
                                    onChange={(value) => setAttributes({ ctaText: value })}
                                    placeholder={__('Get Started', 'xgcta')}
                                    style={{
                                        display: 'inline-block',
                                        padding: '12px 24px',
                                        color: ctaColor,
                                        backgroundColor: ctaBackgroundColor,
                                        borderRadius: `${ctaBorderRadius}px`,
                                        textDecoration: 'none',
                                        fontWeight: '600',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </>
        );
    },

    save: ({ attributes }) => {
        const {
            testimonialQuote,
            authorName,
            authorTitle,
            authorImage,
            showAuthorImage,
            quoteColor,
            authorColor,
            backgroundColor,
            backgroundGradient,
            useGradient,
            quoteFontSize,
            authorFontSize,
            borderRadius,
            padding,
            showQuoteIcon,
            quoteIcon,
            ctaText,
            ctaUrl,
            showCTA,
            ctaColor,
            ctaBackgroundColor,
            ctaBorderRadius,
            alignment
        } = attributes;

        const blockProps = useBlockProps.save({
            className: `xgcta-testimonial xgcta-testimonial-${alignment}`,
            style: {
                background: useGradient ? backgroundGradient : backgroundColor,
                borderRadius: `${borderRadius}px`,
                padding: `${padding}px`,
            }
        });

        return (
            <div {...blockProps}>
                <div className="xgcta-testimonial-content">
                    {showQuoteIcon && (
                        <div className="xgcta-testimonial-icon" style={{ fontSize: '24px', marginBottom: '10px' }}>
                            {quoteIcon}
                        </div>
                    )}
                    <RichText.Content
                        tagName="blockquote"
                        className="xgcta-testimonial-quote"
                        value={testimonialQuote}
                        style={{
                            color: quoteColor,
                            fontSize: `${quoteFontSize}px`,
                            fontStyle: 'italic',
                            margin: '0 0 20px 0'
                        }}
                    />
                    <div className="xgcta-testimonial-author" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        {showAuthorImage && authorImage && (
                            <img 
                                src={authorImage} 
                                alt={authorName}
                                className="xgcta-testimonial-avatar"
                                style={{ 
                                    width: '50px', 
                                    height: '50px', 
                                    borderRadius: '50%',
                                    objectFit: 'cover'
                                }}
                            />
                        )}
                        <div className="xgcta-testimonial-author-info">
                            <RichText.Content
                                tagName="p"
                                className="xgcta-testimonial-author-name"
                                value={authorName}
                                style={{
                                    color: authorColor,
                                    fontSize: `${authorFontSize}px`,
                                    fontWeight: 'bold',
                                    margin: '0'
                                }}
                            />
                            {authorTitle && (
                                <RichText.Content
                                    tagName="p"
                                    className="xgcta-testimonial-author-title"
                                    value={authorTitle}
                                    style={{
                                        color: authorColor,
                                        fontSize: `${authorFontSize - 2}px`,
                                        margin: '0',
                                        opacity: 0.8
                                    }}
                                />
                            )}
                        </div>
                    </div>
                    {showCTA && (
                        <div className="xgcta-testimonial-cta" style={{ marginTop: '20px' }}>
                            <RichText.Content
                                tagName={ctaUrl ? "a" : "span"}
                                className="xgcta-testimonial-cta-button"
                                value={ctaText}
                                href={ctaUrl || undefined}
                                style={{
                                    display: 'inline-block',
                                    padding: '12px 24px',
                                    color: ctaColor,
                                    backgroundColor: ctaBackgroundColor,
                                    borderRadius: `${ctaBorderRadius}px`,
                                    textDecoration: 'none',
                                    fontWeight: '600',
                                    border: 'none'
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        );
    }
});