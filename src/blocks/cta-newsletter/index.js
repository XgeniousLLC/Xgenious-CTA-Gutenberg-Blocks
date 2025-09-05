import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls, ColorPalette } from '@wordpress/block-editor';
import { 
    TextControl, 
    PanelBody, 
    ToggleControl, 
    Button, 
    RangeControl,
    SelectControl,
    GradientPicker,
    __experimentalBoxControl as BoxControl
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './style.scss';
import './editor.scss';

registerBlockType('xgenious/cta-newsletter', {
    edit: ({ attributes, setAttributes }) => {
        const { 
            icon,
            showIcon,
            iconSize,
            title,
            titleColor,
            titleFontSize,
            highlightColor,
            description,
            descriptionColor,
            descriptionFontSize,
            buttonText,
            buttonUrl,
            buttonBackgroundColor,
            buttonTextColor,
            buttonHoverColor,
            buttonFontSize,
            buttonPadding,
            showAltLinks,
            altLinksText,
            altLinks,
            altLinksColor,
            altLinkItemColor,
            altLinksFontSize,
            backgroundColor,
            backgroundGradient,
            useGradient,
            borderRadius,
            paddingTop,
            paddingRight,
            paddingBottom,
            paddingLeft,
            marginTop,
            marginBottom,
            textAlign
        } = attributes;
        
        const blockProps = useBlockProps();

        const addAltLink = () => {
            const newLinks = [...altLinks, {
                text: 'New Link',
                url: '#',
                id: Date.now()
            }];
            setAttributes({ altLinks: newLinks });
        };

        const removeAltLink = (index) => {
            const newLinks = altLinks.filter((_, i) => i !== index);
            setAttributes({ altLinks: newLinks });
        };

        const updateAltLink = (index, field, value) => {
            const newLinks = [...altLinks];
            newLinks[index][field] = value;
            setAttributes({ altLinks: newLinks });
        };

        const containerStyle = {
            background: useGradient ? backgroundGradient : backgroundColor,
            borderRadius: `${borderRadius}px`,
            padding: `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px`,
            margin: `${marginTop}px 0 ${marginBottom}px 0`,
            textAlign: textAlign,
            '--highlight-color': highlightColor,
            '--button-bg': buttonBackgroundColor,
            '--button-color': buttonTextColor,
            '--button-hover-bg': buttonHoverColor,
            '--alt-links-color': altLinksColor,
            '--alt-link-item-color': altLinkItemColor
        };

        const iconStyle = {
            fontSize: `${iconSize}px`
        };

        const titleStyle = {
            color: titleColor,
            fontSize: `${titleFontSize}px`
        };

        const descriptionStyle = {
            color: descriptionColor,
            fontSize: `${descriptionFontSize}px`
        };

        const buttonStyle = {
            backgroundColor: buttonBackgroundColor,
            color: buttonTextColor,
            fontSize: `${buttonFontSize}px`,
            padding: `${buttonPadding.top}px ${buttonPadding.right}px ${buttonPadding.bottom}px ${buttonPadding.left}px`
        };

        const altLinksStyle = {
            color: altLinksColor,
            fontSize: `${altLinksFontSize}px`
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Icon Settings', 'xgcta')} initialOpen={true}>
                        <ToggleControl
                            label={__('Show Icon', 'xgcta')}
                            checked={showIcon}
                            onChange={(value) => setAttributes({ showIcon: value })}
                        />
                        {showIcon && (
                            <>
                                <TextControl
                                    label={__('Icon (Emoji or Text)', 'xgcta')}
                                    value={icon}
                                    onChange={(value) => setAttributes({ icon: value })}
                                    placeholder="🎯"
                                />
                                <RangeControl
                                    label={__('Icon Size', 'xgcta')}
                                    value={iconSize}
                                    onChange={(value) => setAttributes({ iconSize: value })}
                                    min={24}
                                    max={100}
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Content Settings', 'xgcta')} initialOpen={false}>
                        <RangeControl
                            label={__('Title Font Size', 'xgcta')}
                            value={titleFontSize}
                            onChange={(value) => setAttributes({ titleFontSize: value })}
                            min={16}
                            max={48}
                        />
                        <RangeControl
                            label={__('Description Font Size', 'xgcta')}
                            value={descriptionFontSize}
                            onChange={(value) => setAttributes({ descriptionFontSize: value })}
                            min={12}
                            max={24}
                        />
                        <SelectControl
                            label={__('Text Alignment', 'xgcta')}
                            value={textAlign}
                            options={[
                                { label: 'Left', value: 'left' },
                                { label: 'Center', value: 'center' },
                                { label: 'Right', value: 'right' }
                            ]}
                            onChange={(value) => setAttributes({ textAlign: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Colors', 'xgcta')} initialOpen={false}>
                        <p>{__('Title Color', 'xgcta')}</p>
                        <ColorPalette
                            value={titleColor}
                            onChange={(value) => setAttributes({ titleColor: value })}
                        />
                        <p>{__('Highlight Color (for amounts)', 'xgcta')}</p>
                        <ColorPalette
                            value={highlightColor}
                            onChange={(value) => setAttributes({ highlightColor: value })}
                        />
                        <p>{__('Description Color', 'xgcta')}</p>
                        <ColorPalette
                            value={descriptionColor}
                            onChange={(value) => setAttributes({ descriptionColor: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Button Settings', 'xgcta')} initialOpen={false}>
                        <TextControl
                            label={__('Button Text', 'xgcta')}
                            value={buttonText}
                            onChange={(value) => setAttributes({ buttonText: value })}
                        />
                        <TextControl
                            label={__('Button URL', 'xgcta')}
                            value={buttonUrl}
                            onChange={(value) => setAttributes({ buttonUrl: value })}
                        />
                        <RangeControl
                            label={__('Button Font Size', 'xgcta')}
                            value={buttonFontSize}
                            onChange={(value) => setAttributes({ buttonFontSize: value })}
                            min={12}
                            max={24}
                        />
                        <p>{__('Button Background Color', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonBackgroundColor}
                            onChange={(value) => setAttributes({ buttonBackgroundColor: value })}
                        />
                        <p>{__('Button Text Color', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonTextColor}
                            onChange={(value) => setAttributes({ buttonTextColor: value })}
                        />
                        <p>{__('Button Hover Color', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonHoverColor}
                            onChange={(value) => setAttributes({ buttonHoverColor: value })}
                        />
                        <h4>{__('Button Padding', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top & Bottom', 'xgcta')}
                            value={buttonPadding.top}
                            onChange={(value) => setAttributes({ 
                                buttonPadding: { 
                                    ...buttonPadding, 
                                    top: value, 
                                    bottom: value 
                                } 
                            })}
                            min={8}
                            max={40}
                        />
                        <RangeControl
                            label={__('Left & Right', 'xgcta')}
                            value={buttonPadding.left}
                            onChange={(value) => setAttributes({ 
                                buttonPadding: { 
                                    ...buttonPadding, 
                                    left: value, 
                                    right: value 
                                } 
                            })}
                            min={16}
                            max={80}
                        />
                    </PanelBody>

                    <PanelBody title={__('Alternative Links', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Show Alternative Links', 'xgcta')}
                            checked={showAltLinks}
                            onChange={(value) => setAttributes({ showAltLinks: value })}
                        />
                        {showAltLinks && (
                            <>
                                <TextControl
                                    label={__('Links Prefix Text', 'xgcta')}
                                    value={altLinksText}
                                    onChange={(value) => setAttributes({ altLinksText: value })}
                                    placeholder="Or explore:"
                                />
                                <RangeControl
                                    label={__('Links Font Size', 'xgcta')}
                                    value={altLinksFontSize}
                                    onChange={(value) => setAttributes({ altLinksFontSize: value })}
                                    min={10}
                                    max={20}
                                />
                                <p>{__('Links Text Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={altLinksColor}
                                    onChange={(value) => setAttributes({ altLinksColor: value })}
                                />
                                <p>{__('Link Items Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={altLinkItemColor}
                                    onChange={(value) => setAttributes({ altLinkItemColor: value })}
                                />
                                {altLinks.map((link, index) => (
                                    <div key={link.id} style={{ marginBottom: '15px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                                        <h4>{__('Link', 'xgcta')} {index + 1}</h4>
                                        <TextControl
                                            label={__('Link Text', 'xgcta')}
                                            value={link.text}
                                            onChange={(value) => updateAltLink(index, 'text', value)}
                                        />
                                        <TextControl
                                            label={__('Link URL', 'xgcta')}
                                            value={link.url}
                                            onChange={(value) => updateAltLink(index, 'url', value)}
                                        />
                                        {altLinks.length > 1 && (
                                            <Button
                                                isDestructive
                                                onClick={() => removeAltLink(index)}
                                                style={{ marginTop: '5px' }}
                                            >
                                                {__('Remove Link', 'xgcta')}
                                            </Button>
                                        )}
                                    </div>
                                ))}
                                <Button isPrimary onClick={addAltLink}>
                                    {__('Add Link', 'xgcta')}
                                </Button>
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Background & Appearance', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Use Gradient Background', 'xgcta')}
                            checked={useGradient}
                            onChange={(value) => setAttributes({ useGradient: value })}
                        />
                        {useGradient ? (
                            <GradientPicker
                                label={__('Background Gradient', 'xgcta')}
                                value={backgroundGradient}
                                onChange={(value) => setAttributes({ backgroundGradient: value })}
                            />
                        ) : (
                            <>
                                <p>{__('Background Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={backgroundColor}
                                    onChange={(value) => setAttributes({ backgroundColor: value })}
                                />
                            </>
                        )}
                        <RangeControl
                            label={__('Border Radius', 'xgcta')}
                            value={borderRadius}
                            onChange={(value) => setAttributes({ borderRadius: value })}
                            min={0}
                            max={30}
                        />
                    </PanelBody>

                    <PanelBody title={__('Spacing', 'xgcta')} initialOpen={false}>
                        <h4>{__('Padding', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top', 'xgcta')}
                            value={paddingTop}
                            onChange={(value) => setAttributes({ paddingTop: value })}
                            min={10}
                            max={100}
                        />
                        <RangeControl
                            label={__('Right', 'xgcta')}
                            value={paddingRight}
                            onChange={(value) => setAttributes({ paddingRight: value })}
                            min={10}
                            max={100}
                        />
                        <RangeControl
                            label={__('Bottom', 'xgcta')}
                            value={paddingBottom}
                            onChange={(value) => setAttributes({ paddingBottom: value })}
                            min={10}
                            max={100}
                        />
                        <RangeControl
                            label={__('Left', 'xgcta')}
                            value={paddingLeft}
                            onChange={(value) => setAttributes({ paddingLeft: value })}
                            min={10}
                            max={100}
                        />
                        <h4>{__('Margin', 'xgcta')}</h4>
                        <RangeControl
                            label={__('Top', 'xgcta')}
                            value={marginTop}
                            onChange={(value) => setAttributes({ marginTop: value })}
                            min={0}
                            max={100}
                        />
                        <RangeControl
                            label={__('Bottom', 'xgcta')}
                            value={marginBottom}
                            onChange={(value) => setAttributes({ marginBottom: value })}
                            min={0}
                            max={100}
                        />
                    </PanelBody>
                </InspectorControls>
                
                <div {...blockProps}>
                    <div className="xgcta-newsletter-container" style={containerStyle}>
                        {showIcon && (
                            <div className="xgcta-newsletter-icon" style={iconStyle}>
                                {icon}
                            </div>
                        )}
                        <RichText
                            tagName="h3"
                            className="xgcta-newsletter-title"
                            style={titleStyle}
                            value={title}
                            onChange={(value) => setAttributes({ title: value })}
                            placeholder={__('Enter title...', 'xgcta')}
                            allowedFormats={['core/bold', 'core/italic']}
                        />
                        <RichText
                            tagName="div"
                            className="xgcta-newsletter-description"
                            style={descriptionStyle}
                            value={description}
                            onChange={(value) => setAttributes({ description: value })}
                            placeholder={__('Enter description...', 'xgcta')}
                            multiline="p"
                            allowedFormats={['core/bold', 'core/italic', 'core/link']}
                        />
                        <div className="xgcta-newsletter-button-group">
                            <button 
                                className="xgcta-newsletter-button"
                                style={buttonStyle}
                                onClick={(e) => e.preventDefault()}
                            >
                                {buttonText}
                            </button>
                        </div>
                        {showAltLinks && altLinks.length > 0 && (
                            <div className="xgcta-newsletter-alt-links" style={altLinksStyle}>
                                {altLinksText}{' '}
                                {altLinks.map((link, index) => (
                                    <span key={link.id}>
                                        <a 
                                            href={link.url}
                                            className="xgcta-newsletter-alt-link"
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            {link.text}
                                        </a>
                                        {index < altLinks.length - 1 && ' • '}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </>
        );
    },
    save: ({ attributes }) => {
        const { 
            icon,
            showIcon,
            iconSize,
            title,
            titleColor,
            titleFontSize,
            highlightColor,
            description,
            descriptionColor,
            descriptionFontSize,
            buttonText,
            buttonUrl,
            buttonBackgroundColor,
            buttonTextColor,
            buttonHoverColor,
            buttonFontSize,
            buttonPadding,
            showAltLinks,
            altLinksText,
            altLinks,
            altLinksColor,
            altLinkItemColor,
            altLinksFontSize,
            backgroundColor,
            backgroundGradient,
            useGradient,
            borderRadius,
            paddingTop,
            paddingRight,
            paddingBottom,
            paddingLeft,
            marginTop,
            marginBottom,
            textAlign
        } = attributes;
        
        const blockProps = useBlockProps.save();

        const containerStyle = {
            background: useGradient ? backgroundGradient : backgroundColor,
            borderRadius: `${borderRadius}px`,
            padding: `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px`,
            margin: `${marginTop}px 0 ${marginBottom}px 0`,
            textAlign: textAlign,
            '--highlight-color': highlightColor,
            '--button-bg': buttonBackgroundColor,
            '--button-color': buttonTextColor,
            '--button-hover-bg': buttonHoverColor,
            '--alt-links-color': altLinksColor,
            '--alt-link-item-color': altLinkItemColor
        };

        const iconStyle = {
            fontSize: `${iconSize}px`
        };

        const titleStyle = {
            color: titleColor,
            fontSize: `${titleFontSize}px`
        };

        const descriptionStyle = {
            color: descriptionColor,
            fontSize: `${descriptionFontSize}px`
        };

        const buttonStyle = {
            backgroundColor: buttonBackgroundColor,
            color: buttonTextColor,
            fontSize: `${buttonFontSize}px`,
            padding: `${buttonPadding.top}px ${buttonPadding.right}px ${buttonPadding.bottom}px ${buttonPadding.left}px`
        };

        const altLinksStyle = {
            color: altLinksColor,
            fontSize: `${altLinksFontSize}px`
        };

        return (
            <div {...blockProps}>
                <div className="xgcta-newsletter-container" style={containerStyle}>
                    {showIcon && (
                        <div className="xgcta-newsletter-icon" style={iconStyle}>
                            {icon}
                        </div>
                    )}
                    <RichText.Content 
                        tagName="h3"
                        className="xgcta-newsletter-title"
                        style={titleStyle}
                        value={title}
                    />
                    <RichText.Content 
                        tagName="div"
                        className="xgcta-newsletter-description"
                        style={descriptionStyle}
                        value={description || "<p>Enter your description here...</p>"}
                    />
                    <div className="xgcta-newsletter-button-group">
                        <a 
                            href={buttonUrl}
                            className="xgcta-newsletter-button"
                            style={buttonStyle}
                        >
                            {buttonText}
                        </a>
                    </div>
                    {showAltLinks && altLinks.length > 0 && (
                        <div className="xgcta-newsletter-alt-links" style={altLinksStyle}>
                            {altLinksText}{' '}
                            {altLinks.map((link, index) => (
                                <span key={link.id}>
                                    <a 
                                        href={link.url}
                                        className="xgcta-newsletter-alt-link"
                                    >
                                        {link.text}
                                    </a>
                                    {index < altLinks.length - 1 && ' • '}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    }
});