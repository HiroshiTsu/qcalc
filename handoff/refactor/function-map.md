# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,037、ページの関数の一番上の関数 1,841、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25116 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33486 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32481 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26551 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5978 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34411 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24860 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28006 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30227 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15140 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37342 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18566 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27221 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23945 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9972 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21249 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35571 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22938 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22021 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18789 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12511 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23737 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32074 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28447 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19353 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35262 | 146 | tools | 0480-tools-1.js |
| revShells | 18045 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18309 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5276 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15860 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12681 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2910 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11713 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2471 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28628 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9099 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28767 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32353 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 62 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13871 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39560 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5900 | 4 | 2 | commit, commitWork |
| stopping | 5900 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39625 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3720 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5900 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13192 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13871 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38241 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38865 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3720 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2471 | 6 | 1 | applyDualKeys |
| rpnKeys | 2426 | 5 | 1 | buildKeypad |
| digitsSeen | 29636 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37753 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2585 | 2 | 1 | progBand |
| rpnEl | 2785 | 2 | 1 | rpnPaint |
| previewTimer | 3720 | 2 | 1 | exprChanged |
| busyTimer | 5900 | 2 | 1 | commitWork |
| flashTimer | 6271 | 2 | 1 | flashRecorded |
| iRad | 16275 | 2 | 1 | computeCurveSolid |
| engineError | 37753 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 49 | — | 0080-elements-1.js |
| bindPress | 2317 | 25 | — | 0080-elements-1.js |
| openVarPop | 2345 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFindKey | 2393 | 1 | — | 0080-elements-1.js |
| openSymFind | 2394 | 14 | — | 0080-elements-1.js |
| symFields | 2409 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2427 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2473 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2496 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2497 | 12 | — | 0080-elements-1.js |
| setPage | 2509 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2522 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2535 | 9 | — | 0080-elements-1.js |
| progOn | 2555 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2556 | 4 | — | 0080-elements-1.js |
| progType | 2561 | 7 | — | 0080-elements-1.js |
| progInt | 2569 | 5 | — | 0080-elements-1.js |
| progParts | 2574 | 11 | — | 0080-elements-1.js |
| progBand | 2586 | 10 | progEl | 0080-elements-1.js |
| progSave | 2596 | 1 | — | 0080-elements-1.js |
| rpnClean | 2612 | 10 | — | 0080-elements-1.js |
| rpnItem | 2623 | 8 | — | 0080-elements-1.js |
| rpnLine | 2632 | 1 | — | 0080-elements-1.js |
| rpnFill | 2634 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2641 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2648 | 1 | — | 0080-elements-1.js |
| rpnSave | 2650 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2651 | 1 | — | 0080-elements-1.js |
| rpnKey | 2655 | 7 | — | 0080-elements-1.js |
| rpnArg | 2665 | 14 | — | 0080-elements-1.js |
| rpnWork | 2682 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2692 | 1 | — | 0080-elements-1.js |
| rpnTake | 2693 | 16 | — | 0080-elements-1.js |
| rpnOp | 2709 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2734 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2745 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2756 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2762 | 7 | — | 0080-elements-1.js |
| rpnShown | 2773 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2786 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2815 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2818 | 6 | — | 0080-elements-1.js |
| progRefresh | 2825 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2830 | 37 | — | 0080-elements-1.js |
| stepArrow | 2870 | 1 | — | 0080-elements-1.js |
| setExpr | 2902 | 5 | — | 0080-elements-1.js |
| nfOpts | 2911 | 1 | — | 0080-elements-1.js |
| tgt | 2915 | 1 | — | 0080-elements-1.js |
| boxed | 2915 | 1 | — | 0080-elements-1.js |
| targetChanged | 2918 | 1 | — | 0080-elements-1.js |
| boxSelected | 2920 | 1 | — | 0080-elements-1.js |
| stepOver | 2922 | 1 | — | 0080-elements-1.js |
| insert | 2923 | 41 | — | 0080-elements-1.js |
| naturalKey | 2969 | 17 | — | 0080-elements-1.js |
| naturalMove | 2988 | 11 | — | 0080-elements-1.js |
| mlOn | 3007 | 1 | — | 0080-elements-1.js |
| mlSetup | 3017 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3048 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3050 | 1 | — | 0080-elements-1.js |
| mlFromField | 3054 | 23 | — | 0080-elements-1.js |
| mlPlain | 3077 | 5 | — | 0080-elements-1.js |
| mlChanged | 3084 | 9 | — | 0080-elements-1.js |
| mlText | 3093 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3094 | 2 | — | 0080-elements-1.js |
| mlWords | 3097 | 5 | — | 0080-elements-1.js |
| mlInsert | 3103 | 15 | — | 0080-elements-1.js |
| mlAction | 3119 | 8 | — | 0080-elements-1.js |
| action | 3127 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3218 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3332 | 14 | — | 0080-elements-1.js |
| autosize | 3346 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3368 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3375 | 15 | — | 0080-elements-1.js |
| revealX | 3390 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3413 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3452 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3453 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3489 | 1 | — | 0086-key-modes.js |
| kmParen | 3491 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3497 | 5 | — | 0086-key-modes.js |
| kmBuild | 3502 | 12 | — | 0086-key-modes.js |
| firstModes | 3523 | 5 | — | 0086-key-modes.js |
| kmTitle | 3536 | 1 | — | 0086-key-modes.js |
| kmChoose | 3537 | 5 | — | 0086-key-modes.js |
| kmSet | 3542 | 5 | — | 0086-key-modes.js |
| kmSync | 3548 | 24 | — | 0086-key-modes.js |
| kmLeave | 3573 | 1 | — | 0086-key-modes.js |
| focusExpr | 3574 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3588 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3608 | 9 | — | 0090-elements-2.js |
| givenRead | 3624 | 61 | — | 0090-elements-2.js |
| stopped | 3686 | 1 | — | 0090-elements-2.js |
| partOnly | 3688 | 14 | — | 0090-elements-2.js |
| leftOver | 3703 | 4 | — | 0090-elements-2.js |
| normalizeField | 3710 | 7 | — | 0090-elements-2.js |
| draftNow | 3722 | 1 | — | 0090-elements-2.js |
| syncTyping | 3763 | 1 | — | 0090-elements-2.js |
| widthsNow | 3768 | 1 | — | 0090-elements-2.js |
| exprChanged | 3771 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3795 | 1 | — | 0090-elements-2.js |
| asRead | 3796 | 1 | — | 0090-elements-2.js |
| treeProblem | 3817 | 30 | — | 0090-elements-2.js |
| isOpen | 3848 | 1 | — | 0090-elements-2.js |
| updateMathView | 3852 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3885 | 9 | — | 0090-elements-2.js |
| mathMarks | 3897 | 9 | — | 0090-elements-2.js |
| naturalSource | 3912 | 8 | — | 0090-elements-2.js |
| revealAt | 3920 | 10 | — | 0090-elements-2.js |
| revealIn | 3931 | 5 | — | 0090-elements-2.js |
| inputNotes | 3982 | 72 | — | 0090-elements-2.js |
| withNotes | 4056 | 10 | — | 0090-elements-2.js |
| previewFor | 4068 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4093 | 9 | — | 0090-elements-2.js |
| previewRefs | 4105 | 9 | — | 0090-elements-2.js |
| stopPreview | 4116 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4117 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4156 | 17 | — | 0090-elements-2.js |
| resultOf | 4175 | 1 | — | 0090-elements-2.js |
| shownText | 4176 | 6 | — | 0090-elements-2.js |
| displayResult | 4182 | 7 | — | 0090-elements-2.js |
| typedAgain | 4193 | 5 | — | 0090-elements-2.js |
| copyResultText | 4198 | 5 | — | 0090-elements-2.js |
| latexOf | 4206 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4240 | 20 | — | 0090-elements-2.js |
| ungroupText | 4262 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4268 | 4 | — | 0090-elements-2.js |
| resultText | 4272 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4283 | 40 | — | 0090-elements-2.js |
| supText | 4336 | 1 | — | 0090-elements-2.js |
| topApprox | 4338 | 13 | — | 0090-elements-2.js |
| answerWords | 4354 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4362 | 1 | — | 0090-elements-2.js |
| solved | 4363 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4366 | 1 | — | 0090-elements-2.js |
| resultLines | 4376 | 7 | — | 0090-elements-2.js |
| hasUnits | 4384 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4392 | 7 | — | 0090-elements-2.js |
| numberNodes | 4402 | 41 | — | 0090-elements-2.js |
| plainInto | 4444 | 14 | — | 0090-elements-2.js |
| groupText | 4464 | 14 | — | 0090-elements-2.js |
| mathWords | 4482 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4546 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4577 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4614 | 13 | — | 0090-elements-2.js |
| showResult | 4628 | 9 | — | 0090-elements-2.js |
| nearFit | 4637 | 12 | — | 0090-elements-2.js |
| showOnly | 4649 | 20 | — | 0090-elements-2.js |
| showReply | 4669 | 1 | — | 0090-elements-2.js |
| fitLines | 4672 | 37 | — | 0090-elements-2.js |
| isMathWord | 4712 | 1 | — | 0090-elements-2.js |
| mathResult | 4715 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4930 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4931 | 6 | — | 0090-elements-2.js |
| argName | 5017 | 8 | — | 0090-elements-2.js |
| argNames | 5025 | 1 | — | 0090-elements-2.js |
| kindText | 5026 | 7 | — | 0090-elements-2.js |
| lineMessage | 5036 | 1 | — | 0090-elements-2.js |
| localMessage | 5037 | 1 | — | 0090-elements-2.js |
| engineMessage | 5038 | 16 | — | 0090-elements-2.js |
| sayable | 5062 | 1 | — | 0090-elements-2.js |
| POLE | 5063 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5064 | 1 | — | 0090-elements-2.js |
| typedCall | 5066 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5070 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5081 | 1 | — | 0100-giac-1.js |
| casKind | 5085 | 4 | — | 0100-giac-1.js |
| lateReply | 5089 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5091 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5104 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5105 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5115 | 7 | — | 0100-giac-1.js |
| casHint | 5123 | 13 | — | 0100-giac-1.js |
| casLoad | 5139 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5143 | 9 | — | 0100-giac-1.js |
| casFailText | 5154 | 1 | — | 0100-giac-1.js |
| casPlain | 5161 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5162 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5167 | 6 | — | 0100-giac-1.js |
| casChecks | 5176 | 1 | — | 0100-giac-1.js |
| casSame | 5177 | 1 | — | 0100-giac-1.js |
| casClose | 5177 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5178 | 1 | — | 0100-giac-1.js |
| casCheck | 5178 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5185 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5215 | 21 | — | 0100-giac-1.js |
| casAngled | 5241 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5247 | 16 | — | 0100-giac-1.js |
| casSigned | 5266 | 9 | — | 0100-giac-1.js |
| casTry | 5276 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5424 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5447 | 65 | — | 0100-giac-1.js |
| whyNone | 5513 | 6 | — | 0100-giac-1.js |
| topArgs | 5520 | 10 | — | 0100-giac-1.js |
| orderNote | 5532 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5535 | 1 | — | 0100-giac-1.js |
| engineForm | 5536 | 1 | — | 0100-giac-1.js |
| exactAgain | 5547 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5558 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5596 | 15 | — | 0100-giac-1.js |
| quantityName | 5611 | 1 | — | 0100-giac-1.js |
| dimText | 5613 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5625 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5635 | 11 | — | 0100-giac-1.js |
| targetOf | 5647 | 19 | — | 0100-giac-1.js |
| dimSum | 5667 | 1 | — | 0100-giac-1.js |
| powersOf | 5668 | 1 | — | 0100-giac-1.js |
| sourceOf | 5670 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5689 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5690 | 1 | — | 0100-giac-1.js |
| otherKind | 5691 | 1 | — | 0100-giac-1.js |
| nearKind | 5694 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5752 | 25 | — | 0100-giac-1.js |
| showPreview | 5785 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5795 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5796 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5797 | 39 | — | 0100-giac-1.js |
| inchHint | 5839 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5853 | 1 | — | 0100-giac-1.js |
| symbolNote | 5856 | 21 | — | 0100-giac-1.js |
| inNote | 5878 | 4 | — | 0100-giac-1.js |
| inchNote | 5882 | 10 | — | 0100-giac-1.js |
| cutMessage | 5893 | 6 | — | 0100-giac-1.js |
| STARTING | 5900 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5915 | 1 | — | 0100-giac-1.js |
| fieldStep | 5916 | 1 | — | 0100-giac-1.js |
| later | 5917 | 1 | — | 0100-giac-1.js |
| waits | 5918 | 1 | — | 0100-giac-1.js |
| commit | 5939 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5958 | 5 | — | 0100-giac-1.js |
| unanswered | 5965 | 7 | — | 0100-giac-1.js |
| exactCame | 5975 | 3 | — | 0100-giac-1.js |
| commitWork | 5978 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6263 | 1 | — | 0100-giac-1.js |
| keptStale | 6264 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6268 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6272 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6283 | 11 | — | 0100-giac-1.js |
| keepLine | 6294 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6335 | 20 | — | 0100-giac-1.js |
| releaseKept | 6357 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6390 | 1 | — | 0100-giac-1.js |
| keptCut | 6397 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6448 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6473 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6506 | 16 | — | 0100-giac-1.js |
| definitionKept | 6524 | 23 | — | 0100-giac-1.js |
| definitionMade | 6547 | 11 | — | 0100-giac-1.js |
| setInput | 6558 | 13 | — | 0100-giac-1.js |
| hasAns | 6577 | 1 | — | 0110-giac-2.js |
| ansResolved | 6578 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6599 | 7 | — | 0110-giac-2.js |
| announce | 6631 | 7 | — | 0110-giac-2.js |
| formBoxes | 6664 | 1 | — | 0110-giac-2.js |
| cfRow | 6666 | 1 | — | 0110-giac-2.js |
| cfCol | 6667 | 1 | — | 0110-giac-2.js |
| cfOp | 6668 | 1 | — | 0110-giac-2.js |
| cfBig | 6669 | 1 | — | 0110-giac-2.js |
| cfT | 6670 | 1 | — | 0110-giac-2.js |
| cfLbl | 6671 | 1 | — | 0110-giac-2.js |
| textWidth | 6771 | 1 | — | 0110-giac-2.js |
| cfTeX | 6773 | 1 | — | 0110-giac-2.js |
| renderTeX | 6774 | 4 | — | 0110-giac-2.js |
| scanBox | 6782 | 11 | — | 0110-giac-2.js |
| boxText | 6794 | 5 | — | 0110-giac-2.js |
| asUnknown | 6802 | 5 | — | 0110-giac-2.js |
| formUnknown | 6810 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6812 | 9 | — | 0110-giac-2.js |
| formVar | 6822 | 5 | — | 0110-giac-2.js |
| formValue | 6827 | 10 | — | 0110-giac-2.js |
| eqNames | 6838 | 4 | — | 0110-giac-2.js |
| countEq | 6842 | 1 | — | 0110-giac-2.js |
| formProblems | 6844 | 36 | — | 0110-giac-2.js |
| formMissing | 6881 | 9 | — | 0110-giac-2.js |
| openForm | 6891 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7014 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7076 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7100 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7150 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7154 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7189 | 7 | — | 0110-giac-2.js |
| showCellPos | 7196 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7201 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7230 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7240 | 1 | — | 0110-giac-2.js |
| buildEquations | 7241 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7275 | 2 | — | 0110-giac-2.js |
| removeEquation | 7277 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7288 | 6 | — | 0110-giac-2.js |
| eqSide | 7295 | 5 | — | 0110-giac-2.js |
| solveExpr | 7300 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7314 | 4 | — | 0110-giac-2.js |
| closeForm | 7318 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7330 | 4 | — | 0110-giac-2.js |
| focusBox | 7337 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7346 | 11 | — | 0110-giac-2.js |
| formEnter | 7360 | 17 | — | 0110-giac-2.js |
| formChanged | 7377 | 68 | — | 0110-giac-2.js |
| revealResult | 7449 | 14 | — | 0110-giac-2.js |
| formInsert | 7464 | 16 | — | 0110-giac-2.js |
| formCalculate | 7480 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7513 | 8 | — | 0110-giac-2.js |
| formRestore | 7521 | 8 | — | 0110-giac-2.js |
| formRemember | 7530 | 19 | — | 0110-giac-2.js |
| keepDraft | 7552 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7557 | 5 | — | 0110-giac-2.js |
| formStep | 7563 | 14 | — | 0110-giac-2.js |
| formClear | 7577 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7588 | 23 | — | 0110-giac-2.js |
| matrixCells | 7612 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7622 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7635 | 8 | — | 0110-giac-2.js |
| tableIn | 7652 | 18 | — | 0110-giac-2.js |
| splitRow | 7670 | 1 | — | 0110-giac-2.js |
| pasteValue | 7686 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7694 | 10 | — | 0110-giac-2.js |
| pastedValues | 7705 | 7 | — | 0110-giac-2.js |
| pastedCells | 7713 | 8 | — | 0110-giac-2.js |
| pasteText | 7723 | 6 | — | 0110-giac-2.js |
| clipApi | 7732 | 1 | — | 0110-giac-2.js |
| clipShow | 7735 | 4 | — | 0110-giac-2.js |
| clipLook | 7739 | 8 | — | 0110-giac-2.js |
| clipPaste | 7747 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7760 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7829 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7838 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7867 | 27 | — | 0110-giac-2.js |
| parseBlock | 7895 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7909 | 21 | — | 0110-giac-2.js |
| formPaste | 7930 | 28 | — | 0110-giac-2.js |
| splitTop | 7960 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7971 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8014 | 9 | — | 0110-giac-2.js |
| hasX | 8029 | 1 | — | 0110-giac-2.js |
| r6 | 8030 | 1 | — | 0110-giac-2.js |
| eqVars | 8031 | 4 | — | 0110-giac-2.js |
| formGraphable | 8035 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8055 | 12 | — | 0110-giac-2.js |
| around | 8067 | 1 | — | 0110-giac-2.js |
| pairText | 8069 | 1 | — | 0110-giac-2.js |
| formGraph | 8070 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8154 | 11 | — | 0120-giac-3.js |
| plotSystem | 8166 | 15 | — | 0120-giac-3.js |
| matrixRows | 8192 | 15 | — | 0120-giac-3.js |
| graphRoute | 8207 | 39 | — | 0120-giac-3.js |
| graphOf | 8246 | 23 | — | 0120-giac-3.js |
| graphLabel | 8270 | 2 | — | 0120-giac-3.js |
| plottable | 8277 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8289 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8306 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8312 | 1 | — | 0120-giac-3.js |
| beforeClose | 8314 | 4 | — | 0120-giac-3.js |
| selectBox | 8320 | 17 | — | 0120-giac-3.js |
| firstPart | 8339 | 1 | — | 0120-giac-3.js |
| referenceParts | 8353 | 1 | — | 0120-giac-3.js |
| referenceText | 8354 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8355 | 1 | — | 0120-giac-3.js |
| lineRefs | 8357 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8358 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8385 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8407 | 1 | — | 0120-giac-3.js |
| asValue | 8410 | 1 | — | 0120-giac-3.js |
| refsPut | 8412 | 23 | — | 0120-giac-3.js |
| putAns | 8441 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8452 | 1 | — | 0120-giac-3.js |
| isOwnName | 8463 | 1 | — | 0120-giac-3.js |
| ansApart | 8464 | 1 | — | 0120-giac-3.js |
| ansFixed | 8465 | 12 | — | 0120-giac-3.js |
| ansNot | 8477 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8491 | 1 | — | 0120-giac-3.js |
| hasConstant | 8524 | 4 | — | 0120-giac-3.js |
| rowValue | 8529 | 9 | — | 0120-giac-3.js |
| wrapValue | 8543 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8546 | 7 | — | 0120-giac-3.js |
| roundHowText | 8554 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8560 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8566 | 1 | — | 0120-giac-3.js |
| sureZeros | 8571 | 6 | — | 0120-giac-3.js |
| endsOf | 8578 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8582 | 1 | — | 0120-giac-3.js |
| farFrom | 8584 | 8 | — | 0120-giac-3.js |
| halfUlp | 8593 | 1 | — | 0120-giac-3.js |
| keptValue | 8601 | 11 | — | 0120-giac-3.js |
| applyUnc | 8614 | 1 | — | 0120-giac-3.js |
| settlePM | 8619 | 1 | — | 0120-giac-3.js |
| settleUnc | 8624 | 24 | — | 0120-giac-3.js |
| pmRight | 8665 | 1 | — | 0120-giac-3.js |
| lossKind | 8666 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8681 | 1 | — | 0120-giac-3.js |
| lossFound | 8685 | 18 | — | 0120-giac-3.js |
| settleLoss | 8705 | 35 | — | 0120-giac-3.js |
| lossPreview | 8742 | 6 | — | 0120-giac-3.js |
| decParts | 8750 | 1 | — | 0120-giac-3.js |
| sigDigits | 8752 | 1 | — | 0120-giac-3.js |
| roundSig | 8754 | 1 | — | 0120-giac-3.js |
| decAgree | 8756 | 1 | — | 0120-giac-3.js |
| curPrecision | 8758 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8762 | 1 | — | 0120-giac-3.js |
| ansBack | 8778 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8795 | 1 | — | 0120-giac-3.js |
| bigGet | 8801 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8804 | 1 | — | 0120-giac-3.js |
| bigTried | 8805 | 1 | — | 0120-giac-3.js |
| hpGet | 8806 | 1 | — | 0120-giac-3.js |
| selUnc | 8810 | 5 | — | 0120-giac-3.js |
| lineUsable | 8816 | 1 | — | 0120-giac-3.js |
| refApprox | 8818 | 7 | — | 0120-giac-3.js |
| refineRefs | 8829 | 36 | — | 0120-giac-3.js |
| askExact | 8875 | 8 | — | 0120-giac-3.js |
| askValue | 8883 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8899 | 23 | — | 0120-giac-3.js |
| knowSure | 8924 | 26 | — | 0120-giac-3.js |
| sureRefs | 8951 | 6 | — | 0120-giac-3.js |
| lineAgain | 8962 | 1 | — | 0120-giac-3.js |
| ungrouped | 8963 | 1 | — | 0120-giac-3.js |
| bigExact | 8964 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9005 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9017 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9023 | 4 | — | 0120-giac-3.js |
| insertResult | 9028 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9066 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9075 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9077 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9083 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9084 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9092 | 1 | — | 0120-giac-3.js |
| renderHistory | 9100 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9139 | 6 | — | 0120-giac-3.js |
| drawOlder | 9145 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9162 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9166 | 12 | — | 0120-giac-3.js |
| seenExpr | 9179 | 1 | — | 0120-giac-3.js |
| historyItem | 9181 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9246 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9272 | 16 | — | 0120-giac-3.js |
| oneItems | 9295 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9296 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9297 | 11 | — | 0120-giac-3.js |
| oneLines | 9308 | 19 | — | 0120-giac-3.js |
| edgeFade | 9329 | 6 | — | 0120-giac-3.js |
| fadeSel | 9339 | 1 | — | 0120-giac-3.js |
| fadesIn | 9340 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9353 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9366 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9400 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9422 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9423 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9431 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9466 | 1 | — | 0120-giac-3.js |
| historyMenu | 9467 | 93 | — | 0120-giac-3.js |
| functionOfX | 9562 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9571 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9586 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9645 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9655 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9667 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9682 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9687 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9700 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9702 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9715 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9718 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9739 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9745 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9746 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9753 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9783 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9784 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9788 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9806 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9924 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9972 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10161 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10224 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10259 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10280 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11394 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11408 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11411 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11417 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11418 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11439 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11440 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11452 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11462 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11524 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11564 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11697 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11734 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11741 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11742 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11754 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11755 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11756 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11757 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11763 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11792 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11804 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11814 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11830 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11884 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11925 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11934 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11943 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11952 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11962 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11978 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11986 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11992 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12008 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12012 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12024 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12025 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12027 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12030 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12036 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12052 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12053 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12055 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12062 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12083 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12094 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12105 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12128 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12138 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12148 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12155 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12163 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12164 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12213 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12217 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12229 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12283 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12295 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12313 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12314 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12315 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12315 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12315 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12319 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12330 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12331 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12337 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12354 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12361 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12372 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12380 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12408 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12410 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12424 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12439 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12472 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12486 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12493 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12494 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12506 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12511 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12673 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12683 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12701 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12710 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12731 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12737 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12758 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12764 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12774 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12789 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12822 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12827 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12866 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12894 | 4 | — | 0150-a-line-of-the.js |
| layers | 12898 | 17 | — | 0150-a-line-of-the.js |
| panel | 12917 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12962 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13037 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13068 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13085 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13136 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13166 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13193 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13198 | 14 | — | 0160-examples.js |
| runStarter | 13212 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13222 | 1 | — | 0160-examples.js |
| useExample | 13364 | 4 | — | 0160-examples.js |
| openExamples | 13368 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13404 | 8 | — | 0170-catalogs.js |
| readCatalog | 13419 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13485 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13493 | 7 | — | 0170-catalogs.js |
| catName | 13541 | 1 | — | 0170-catalogs.js |
| openCatalog | 13711 | 67 | — | 0170-catalogs.js |
| localName | 13783 | 8 | — | 0170-catalogs.js |
| catalogRow | 13791 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13831 | 6 | — | 0170-catalogs.js |
| argSep | 13839 | 1 | — | 0170-catalogs.js |
| syntaxText | 13840 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13851 | 4 | — | 0170-catalogs.js |
| useItem | 13855 | 5 | — | 0170-catalogs.js |
| unitText | 13898 | 5 | — | 0170-catalogs.js |
| loadSugData | 13903 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13910 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13938 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13954 | 15 | — | 0170-catalogs.js |
| unitsIn | 13971 | 14 | — | 0170-catalogs.js |
| unitNote | 13985 | 1 | — | 0170-catalogs.js |
| conversionChips | 14025 | 13 | — | 0170-catalogs.js |
| nameChips | 14040 | 40 | — | 0170-catalogs.js |
| ownChips | 14081 | 7 | — | 0170-catalogs.js |
| unitCategory | 14089 | 4 | — | 0170-catalogs.js |
| showSuggest | 14093 | 11 | — | 0170-catalogs.js |
| applySuggest | 14105 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14131 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14173 | 62 | — | 0170-catalogs.js |
| argContext | 14241 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14259 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14296 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14330 | 1 | — | 0180-plot.js |
| topParts | 14332 | 12 | — | 0180-plot.js |
| topEquals | 14345 | 9 | — | 0180-plot.js |
| polarText | 14355 | 1 | — | 0180-plot.js |
| lineItems | 14357 | 28 | — | 0180-plot.js |
| equal2dKey | 14389 | 1 | — | 0180-plot.js |
| equal2dFor | 14390 | 9 | — | 0180-plot.js |
| plotItems | 14399 | 7 | — | 0180-plot.js |
| itemDefines | 14409 | 1 | — | 0180-plot.js |
| boxKind | 14424 | 1 | — | 0180-plot.js |
| tRange | 14426 | 1 | — | 0180-plot.js |
| sampleCurve | 14428 | 28 | — | 0180-plot.js |
| marchCells | 14458 | 48 | — | 0180-plot.js |
| gridAxis | 14506 | 1 | — | 0180-plot.js |
| computeImplicit | 14508 | 50 | — | 0180-plot.js |
| implicitWindow | 14559 | 8 | — | 0180-plot.js |
| shownExpr | 14570 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14582 | 1 | — | 0190-sliders.js |
| fkLetters | 14585 | 4 | — | 0190-sliders.js |
| sliderLetters | 14589 | 10 | — | 0190-sliders.js |
| withSliders | 14600 | 4 | — | 0190-sliders.js |
| sliderOf | 14607 | 9 | — | 0190-sliders.js |
| sliderSet | 14616 | 5 | — | 0190-sliders.js |
| sliderValues | 14621 | 5 | — | 0190-sliders.js |
| sliderShown | 14626 | 1 | — | 0190-sliders.js |
| sliderBox | 14629 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14757 | 22 | — | 0190-sliders.js |
| sliderGif | 14781 | 39 | — | 0190-sliders.js |
| frameWithBand | 14821 | 12 | — | 0190-sliders.js |
| closedCurve | 14835 | 6 | — | 0190-sliders.js |
| selfCrossings | 14847 | 35 | — | 0190-sliders.js |
| crossesItself | 14882 | 40 | — | 0190-sliders.js |
| polarCover | 14931 | 42 | — | 0190-sliders.js |
| overlapShare | 14973 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15013 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15044 | 1 | — | 0190-sliders.js |
| curveValue | 15045 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15066 | 23 | — | 0190-sliders.js |
| computeCurves | 15089 | 12 | — | 0190-sliders.js |
| curvesBox | 15102 | 8 | — | 0190-sliders.js |
| drawCurves | 15110 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15130 | 10 | — | 0190-sliders.js |
| openPlot | 15140 | 213 | — | 0190-sliders.js |
| openPlotWith | 15361 | 30 | — | 0190-sliders.js |
| askEngine | 15396 | 4 | — | 0190-sliders.js |
| askNumber | 15405 | 4 | — | 0190-sliders.js |
| askText | 15411 | 1 | — | 0190-sliders.js |
| withoutC | 15415 | 8 | — | 0190-sliders.js |
| applyPending | 15424 | 45 | — | 0190-sliders.js |
| compute | 15483 | 100 | — | 0190-sliders.js |
| autoView | 15583 | 50 | — | 0190-sliders.js |
| ctlRoom | 15634 | 4 | — | 0190-sliders.js |
| withoutRoom | 15639 | 5 | — | 0190-sliders.js |
| gifRoom | 15645 | 5 | — | 0190-sliders.js |
| niceStep | 15650 | 6 | — | 0190-sliders.js |
| fmt | 15657 | 7 | — | 0190-sliders.js |
| gridValues | 15666 | 8 | — | 0190-sliders.js |
| viewOk | 15675 | 4 | — | 0190-sliders.js |
| draw | 15679 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15790 | 27 | — | 0190-sliders.js |
| shortValue | 15819 | 10 | — | 0190-sliders.js |
| zoom | 15829 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15860 | 134 | — | 0190-sliders.js |
| showPoint | 15994 | 22 | — | 0190-sliders.js |
| setItems | 16017 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16049 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16097 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16098 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16103 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16122 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16126 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16127 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16142 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16171 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16185 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16210 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16273 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16278 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16281 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16285 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16297 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16311 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16317 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16326 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16352 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16370 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16394 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16406 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16415 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16418 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16428 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16448 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16471 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16481 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16495 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16523 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16529 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16551 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16553 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16573 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16596 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16602 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16610 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16632 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16663 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16669 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16679 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16711 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16731 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16733 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16743 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16761 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16769 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16778 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16808 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16820 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16833 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16835 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16840 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16846 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16847 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16849 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16850 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16857 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16867 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16875 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16927 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16948 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16953 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16961 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16976 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17008 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17077 | 65 | — | 0230-area.js |
| syncAreaBox | 17143 | 8 | — | 0230-area.js |
| setAreaOpen | 17153 | 11 | — | 0230-area.js |
| revToggled | 17166 | 11 | — | 0230-area.js |
| revFailed | 17185 | 6 | — | 0230-area.js |
| revLit | 17191 | 1 | — | 0230-area.js |
| revTo3d | 17192 | 25 | — | 0230-area.js |
| revHint | 17219 | 13 | — | 0230-area.js |
| revReady | 17234 | 7 | — | 0230-area.js |
| buildShapes | 17245 | 27 | — | 0230-area.js |
| buildShapes2d | 17272 | 1 | — | 0230-area.js |
| drawShape2d | 17275 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17287 | 23 | — | 0230-area.js |
| areaG | 17310 | 1 | — | 0230-area.js |
| areaTyped | 17314 | 1 | — | 0230-area.js |
| areaPairChanged | 17315 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17387 | 16 | — | 0230-area.js |
| findCrossings | 17407 | 52 | — | 0230-area.js |
| crossingsOver | 17462 | 12 | — | 0230-area.js |
| short | 17475 | 1 | — | 0230-area.js |
| splitRoots | 17477 | 8 | — | 0230-area.js |
| computeArea | 17488 | 12 | — | 0230-area.js |
| areaNotDrawn | 17501 | 10 | — | 0230-area.js |
| areaKey | 17512 | 4 | — | 0230-area.js |
| showAreaMode | 17516 | 7 | — | 0230-area.js |
| setAreaMode | 17523 | 11 | — | 0230-area.js |
| revealArea | 17535 | 9 | — | 0230-area.js |
| computeAreaOnly | 17545 | 95 | — | 0230-area.js |
| seriesY | 17642 | 11 | — | 0230-area.js |
| drawArea | 17653 | 88 | — | 0230-area.js |
| fmtK | 17742 | 5 | — | 0230-area.js |
| revState | 17748 | 4 | — | 0230-area.js |
| revUndoable | 17752 | 12 | — | 0230-area.js |
| revRestore | 17764 | 7 | — | 0230-area.js |
| revOpen | 17772 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17791 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17792 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17794 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17799 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17811 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17814 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17827 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17842 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17891 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17898 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17905 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17916 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17939 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17960 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17974 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17984 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17988 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18043 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18045 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18191 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18218 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18309 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18455 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18487 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18500 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18516 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18517 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18519 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18531 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18544 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18551 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18555 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18566 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18772 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18789 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18955 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18973 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18976 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19000 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19020 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19027 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19052 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19065 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19131 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19244 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19279 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19292 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19322 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19344 | 1 | — | 0260-volume.js |
| shapeTo3d | 19346 | 7 | — | 0260-volume.js |
| buildVolume3d | 19353 | 146 | — | 0260-volume.js |
| volumeAuto | 19501 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19513 | 7 | — | 0260-volume.js |
| drawSphere | 19522 | 26 | — | 0260-volume.js |
| clearVolume | 19549 | 8 | — | 0260-volume.js |
| setVolumeShade | 19559 | 15 | — | 0260-volume.js |
| solidNow | 19582 | 7 | — | 0260-volume.js |
| showSolidValues | 19589 | 17 | — | 0260-volume.js |
| solidRefresh | 19607 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19612 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19619 | 30 | — | 0260-volume.js |
| volumeSetup | 19650 | 10 | — | 0260-volume.js |
| realRegion | 19670 | 10 | — | 0260-volume.js |
| findRealRegion | 19680 | 58 | — | 0260-volume.js |
| signChanges | 19739 | 9 | — | 0260-volume.js |
| polar | 19748 | 1 | — | 0260-volume.js |
| regionExpr | 19751 | 6 | — | 0260-volume.js |
| regionNumeric | 19759 | 10 | — | 0260-volume.js |
| regionDigits | 19770 | 1 | — | 0260-volume.js |
| regionExact | 19776 | 1 | — | 0260-volume.js |
| regionIntegral | 19779 | 8 | — | 0260-volume.js |
| aboutValue | 19788 | 1 | — | 0260-volume.js |
| computeVolume | 19791 | 32 | — | 0260-volume.js |
| encOffer | 19826 | 9 | — | 0260-volume.js |
| computeSurface | 19837 | 71 | — | 0260-volume.js |
| encD | 19931 | 1 | — | 0260-volume.js |
| encGrid | 19933 | 5 | — | 0260-volume.js |
| encParts | 19939 | 22 | — | 0260-volume.js |
| encEdge | 19963 | 14 | — | 0260-volume.js |
| nearSimples | 19978 | 12 | — | 0260-volume.js |
| nearSimple | 19990 | 1 | — | 0260-volume.js |
| shiftSq | 19992 | 1 | — | 0260-volume.js |
| encValues | 19994 | 1 | — | 0260-volume.js |
| encRound | 19996 | 39 | — | 0260-volume.js |
| encRect | 20037 | 33 | — | 0260-volume.js |
| encSum | 20072 | 28 | — | 0260-volume.js |
| encNumeric | 20102 | 6 | — | 0260-volume.js |
| encText | 20109 | 12 | — | 0260-volume.js |
| encExpr | 20123 | 13 | — | 0260-volume.js |
| encIntegral | 20138 | 20 | — | 0260-volume.js |
| encRegion | 20161 | 34 | — | 0260-volume.js |
| computeEnclosed | 20196 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20286 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20287 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20300 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20312 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20333 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20335 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20435 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20508 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20525 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20525 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20527 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20535 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20550 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20558 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20564 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20599 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20609 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20621 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20705 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20711 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20720 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20799 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20801 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20810 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20835 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20866 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20932 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20952 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20965 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20976 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20977 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20983 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21041 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21042 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21042 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21044 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21045 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21046 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21083 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21097 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21098 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21104 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21128 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21137 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21172 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21179 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21182 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21189 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21207 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21214 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21242 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21248 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21249 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21439 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21452 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21502 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21510 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21526 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21560 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21578 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21579 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21586 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21592 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21604 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21609 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21624 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21643 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21664 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21714 | 10 | — | 0290-3d-plot-1.js |
| labText | 21725 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21728 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21729 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21740 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21755 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21760 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21779 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21794 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21823 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21825 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21827 | 1 | — | 0290-3d-plot-1.js |
| digits | 21829 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21839 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21843 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21850 | 29 | — | 0290-3d-plot-1.js |
| digText | 21880 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21889 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21891 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21893 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21897 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21909 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21989 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21998 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22014 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22021 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22196 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22223 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22252 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22273 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22285 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22298 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22311 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22369 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22372 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22401 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22479 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22510 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22551 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22596 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22603 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22609 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22618 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22623 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22629 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22630 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22631 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22635 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22636 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22637 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22645 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22697 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22721 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22778 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22808 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22841 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22865 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22872 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22931 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22938 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23149 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23168 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23211 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23214 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23215 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23217 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23221 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23227 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23342 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23391 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23411 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23546 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23559 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23616 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23737 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23902 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23945 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24146 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24167 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24169 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24180 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24199 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24230 | 1 | — | 0310-3d-plot-3.js |
| pp | 24232 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24235 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24242 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24252 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24259 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24297 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24337 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24345 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24352 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24382 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24384 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24391 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24408 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24422 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24497 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24612 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24682 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24711 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24764 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24789 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24848 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24860 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25112 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25116 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25903 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25916 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25937 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25968 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26188 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26191 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26200 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26205 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26213 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26214 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26220 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26231 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26232 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26245 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26278 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26292 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26312 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26335 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26359 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26379 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26396 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26401 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26407 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26421 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26422 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26447 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26473 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26487 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26511 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26524 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26551 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27095 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27101 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27105 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27106 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27107 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27113 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27132 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27190 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27194 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27200 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27208 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27221 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27426 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27483 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27486 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27489 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27490 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27491 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27517 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27524 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27536 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27545 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27565 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27588 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27594 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27598 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27617 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27655 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27699 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27733 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27735 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27736 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27742 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27744 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27756 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27769 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27781 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27792 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27811 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27824 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27846 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27853 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27865 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27870 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27915 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27943 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27958 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28006 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28254 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28279 | 14 | — | 0380-user-definitions.js |
| noteNames | 28294 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28313 | 8 | — | 0380-user-definitions.js |
| noArgument | 28322 | 1 | — | 0380-user-definitions.js |
| savedForm | 28324 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28329 | 30 | — | 0380-user-definitions.js |
| renameDef | 28363 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28374 | 5 | — | 0380-user-definitions.js |
| defsNow | 28424 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28430 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28446 | 1 | — | 0380-user-definitions.js |
| openDefs | 28447 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28602 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28610 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28629 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28664 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28675 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28676 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28688 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28695 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28704 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28708 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28756 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28768 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28789 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28801 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28814 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28827 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28828 | 31 | — | 0400-history-search-selection.js |
| selKey | 28864 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28865 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28889 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28914 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28922 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28951 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28958 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28972 | 15 | — | 0400-history-search-selection.js |
| putSum | 28988 | 35 | — | 0400-history-search-selection.js |
| selMore | 29023 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29061 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29066 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29078 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29079 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29095 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29104 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29141 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29155 | 7 | — | 0410-memory-keys.js |
| showMemory | 29162 | 12 | — | 0410-memory-keys.js |
| memOp | 29180 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29200 | 1 | — | 0410-memory-keys.js |
| memRecall | 29209 | 3 | — | 0410-memory-keys.js |
| memAdd | 29214 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_25 | 29287 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29302 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29320 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29335 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29352 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29357 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29374 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29384 | 5 | — | 0420-what-is-new.js |
| CARDS | 29391 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 29401 | 5 | — | 0420-what-is-new.js |
| closeNews | 29408 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29409 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29453 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29476 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29477 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29480 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29491 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29493 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29521 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29527 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29535 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29540 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29549 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29599 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29601 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29617 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29627 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29637 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29645 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29647 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29668 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29690 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29708 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29717 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29734 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29737 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29743 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29752 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29762 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29773 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29798 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29802 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29809 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29830 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29831 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29845 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29851 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29857 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29872 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29976 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29983 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30011 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30017 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30026 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30033 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30040 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30046 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30051 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30056 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30057 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30058 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30067 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30072 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30083 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30090 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30114 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30117 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30131 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30132 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30141 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30172 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30182 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30187 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30190 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30193 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30197 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30208 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30227 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30468 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30485 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30487 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30495 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30499 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30506 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30515 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30522 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30529 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30552 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30553 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30557 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30569 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30583 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30645 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30678 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30765 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30782 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30787 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30793 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30831 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30833 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30835 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30838 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30845 | 1 | — | 0440-everyday-calculations.js |
| grown | 30848 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30850 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30930 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30932 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30972 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30979 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30982 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30984 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30984 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30986 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30988 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30997 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31003 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31021 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31025 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31084 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31096 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31106 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31204 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31278 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31329 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31406 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31450 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31460 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31522 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31529 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31531 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31551 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31552 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31553 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31555 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31558 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31559 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31605 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31620 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31624 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31630 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31636 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31683 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31699 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31701 | 5 | — | 0460-statistics-1.js |
| statNum | 31707 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31722 | 5 | — | 0460-statistics-1.js |
| statVal | 31731 | 4 | — | 0460-statistics-1.js |
| statPlain | 31743 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31754 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31766 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31778 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31791 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31798 | 4 | — | 0460-statistics-1.js |
| statMedian | 31808 | 1 | — | 0460-statistics-1.js |
| statSum | 31812 | 5 | — | 0460-statistics-1.js |
| statDevs | 31819 | 4 | — | 0460-statistics-1.js |
| statOne | 31824 | 17 | — | 0460-statistics-1.js |
| allSame | 31844 | 1 | — | 0460-statistics-1.js |
| statLine | 31847 | 17 | — | 0460-statistics-1.js |
| statR2 | 31867 | 9 | — | 0460-statistics-1.js |
| statModels | 31877 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32002 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32016 | 1 | — | 0460-statistics-1.js |
| notePut | 32017 | 1 | — | 0460-statistics-1.js |
| noteSum | 32018 | 1 | — | 0460-statistics-1.js |
| cellPut | 32021 | 1 | — | 0460-statistics-1.js |
| cellSum | 32022 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32023 | 21 | — | 0460-statistics-1.js |
| slipKey | 32072 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32074 | 155 | — | 0460-statistics-1.js |
| importDecode | 32246 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32264 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32285 | 7 | — | 0460-statistics-1.js |
| importParse | 32293 | 33 | — | 0460-statistics-1.js |
| importFailText | 32326 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32340 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32355 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32431 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32455 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32461 | 2 | — | 0460-statistics-1.js |
| noteWord | 32465 | 1 | — | 0460-statistics-1.js |
| noteUses | 32467 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32481 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33194 | 9 | — | 0470-statistics-2.js |
| DISTS | 33204 | 7 | — | 0470-statistics-2.js |
| distCheck | 33213 | 7 | — | 0470-statistics-2.js |
| distPdf | 33221 | 14 | — | 0470-statistics-2.js |
| distMoments | 33256 | 7 | — | 0470-statistics-2.js |
| distRange | 33263 | 8 | — | 0470-statistics-2.js |
| distExpr | 33277 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33292 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33312 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33355 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33383 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33399 | 8 | — | 0470-statistics-2.js |
| tickNum | 33407 | 1 | — | 0470-statistics-2.js |
| binStep | 33411 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33422 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33424 | 1 | — | 0470-statistics-2.js |
| statsNow | 33430 | 1 | — | 0470-statistics-2.js |
| statsWith | 33437 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33449 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33472 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33486 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34242 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34248 | 5 | — | 0470-statistics-2.js |
| unitKind | 34266 | 1 | — | 0470-statistics-2.js |
| convUnits | 34269 | 1 | — | 0470-statistics-2.js |
| unitShort | 34271 | 1 | — | 0470-statistics-2.js |
| unitName | 34273 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34275 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34276 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34278 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34280 | 4 | — | 0470-statistics-2.js |
| plainText | 34290 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34292 | 6 | — | 0470-statistics-2.js |
| currencySign | 34299 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34306 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34312 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34314 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34317 | 1 | — | 0470-statistics-2.js |
| unitParts | 34319 | 13 | — | 0470-statistics-2.js |
| unitWords | 34333 | 1 | — | 0470-statistics-2.js |
| unitFind | 34335 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34357 | 33 | — | 0470-statistics-2.js |
| openConverter | 34392 | 5 | — | 0470-statistics-2.js |
| convertPane | 34404 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34411 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34875 | 7 | — | 0480-tools-1.js |
| toolTexts | 34887 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34900 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34909 | 4 | — | 0480-tools-1.js |
| toolMoment | 34918 | 1 | — | 0480-tools-1.js |
| toolCopy | 34919 | 1 | — | 0480-tools-1.js |
| toolKeep | 34920 | 1 | — | 0480-tools-1.js |
| toolMemo | 34922 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34923 | 1 | — | 0480-tools-1.js |
| itApi | 34924 | 8 | — | 0480-tools-1.js |
| loadCAD | 34933 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34939 | 4 | — | 0480-tools-1.js |
| cadApi | 34943 | 12 | — | 0480-tools-1.js |
| openCAD | 34955 | 4 | — | 0480-tools-1.js |
| pickCad | 34961 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34986 | 8 | — | 0480-tools-1.js |
| cadArrived | 34994 | 26 | — | 0480-tools-1.js |
| loadAR | 35021 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35024 | 4 | — | 0480-tools-1.js |
| arApi | 35030 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35037 | 3 | — | 0480-tools-1.js |
| loadTech | 35043 | 4 | — | 0480-tools-1.js |
| jsonOf | 35047 | 1 | — | 0480-tools-1.js |
| techApi | 35048 | 23 | — | 0480-tools-1.js |
| openTech | 35071 | 3 | — | 0480-tools-1.js |
| openToolLine | 35075 | 1 | — | 0480-tools-1.js |
| itKindOf | 35080 | 17 | — | 0480-tools-1.js |
| itWork | 35097 | 4 | — | 0480-tools-1.js |
| itPreview | 35102 | 8 | — | 0480-tools-1.js |
| itCommit | 35111 | 13 | — | 0480-tools-1.js |
| updateItBand | 35127 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35143 | 3 | — | 0480-tools-1.js |
| useTool | 35146 | 12 | — | 0480-tools-1.js |
| toolRow | 35158 | 5 | — | 0480-tools-1.js |
| openTools | 35164 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35234 | 2 | — | 0480-tools-1.js |
| PV | 35237 | 23 | — | 0480-tools-1.js |
| PHYS | 35262 | 146 | — | 0480-tools-1.js |
| typedSig | 35410 | 8 | — | 0480-tools-1.js |
| sigRound | 35422 | 17 | — | 0480-tools-1.js |
| unitShow | 35440 | 1 | — | 0480-tools-1.js |
| supNum | 35441 | 1 | — | 0480-tools-1.js |
| unitDim | 35444 | 8 | — | 0480-tools-1.js |
| closedExpr | 35455 | 1 | — | 0480-tools-1.js |
| physValue | 35456 | 16 | — | 0480-tools-1.js |
| physParse | 35473 | 6 | — | 0480-tools-1.js |
| physAsk | 35492 | 1 | — | 0480-tools-1.js |
| physGate | 35494 | 25 | — | 0480-tools-1.js |
| physSolve | 35519 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35571 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35768 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35769 | 1 | — | 0480-tools-1.js |
| prRng | 35772 | 5 | — | 0480-tools-1.js |
| prGcd | 35777 | 1 | — | 0480-tools-1.js |
| prQ | 35778 | 1 | — | 0480-tools-1.js |
| prQtext | 35779 | 1 | — | 0480-tools-1.js |
| prPoly | 35782 | 9 | — | 0480-tools-1.js |
| prMake | 35792 | 75 | — | 0480-tools-1.js |
| prSteps | 35868 | 1 | — | 0480-tools-1.js |
| prAsk | 35869 | 6 | — | 0480-tools-1.js |
| prAnswer | 35876 | 8 | — | 0480-tools-1.js |
| prParts | 35885 | 7 | — | 0480-tools-1.js |
| prJudge | 35893 | 23 | — | 0480-tools-1.js |
| prHint | 35917 | 11 | — | 0480-tools-1.js |
| prRedo | 35928 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35929 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35930 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35934 | 2 | — | 0480-tools-1.js |
| prIsIT | 35936 | 1 | — | 0480-tools-1.js |
| prSub | 35937 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35938 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35939 | 76 | — | 0480-tools-1.js |
| prAskIT | 36015 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36041 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36053 | 18 | — | 0480-tools-1.js |
| prHintIT | 36072 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36100 | 32 | — | 0480-tools-1.js |
| itGoName | 36248 | 6 | — | 0490-tools-2.js |
| itGo | 36254 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36259 | 23 | — | 0490-tools-2.js |
| openITIndex | 36282 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36296 | 13 | — | 0490-tools-2.js |
| prPrint | 36309 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36319 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36429 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36513 | 1 | — | 0490-tools-2.js |
| cardOf | 36522 | 1 | — | 0490-tools-2.js |
| levelName | 36523 | 1 | — | 0490-tools-2.js |
| openLearn | 36524 | 31 | — | 0490-tools-2.js |
| cardGraph | 36556 | 37 | — | 0490-tools-2.js |
| cardExample | 36597 | 18 | — | 0490-tools-2.js |
| cardSection | 36615 | 1 | — | 0490-tools-2.js |
| symLearned | 36632 | 1 | — | 0490-tools-2.js |
| symDictInto | 36633 | 25 | — | 0490-tools-2.js |
| symExample | 36662 | 7 | — | 0490-tools-2.js |
| symSlider | 36670 | 28 | — | 0490-tools-2.js |
| openSymCard | 36699 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36726 | 33 | — | 0490-tools-2.js |
| openCard | 36760 | 35 | — | 0490-tools-2.js |
| autoArgs | 36796 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36797 | 27 | — | 0490-tools-2.js |
| keyWhere | 36828 | 8 | — | 0490-tools-2.js |
| howShown | 36836 | 1 | — | 0490-tools-2.js |
| howGo | 36837 | 1 | — | 0490-tools-2.js |
| howRow | 36838 | 9 | — | 0490-tools-2.js |
| cardForLine | 36848 | 24 | — | 0490-tools-2.js |
| cardKeys | 36873 | 1 | — | 0490-tools-2.js |
| cardHow | 36878 | 7 | — | 0490-tools-2.js |
| lsE | 36886 | 1 | — | 0490-tools-2.js |
| lsS | 36887 | 1 | — | 0490-tools-2.js |
| ownText | 36889 | 1 | — | 0490-tools-2.js |
| lessonFill | 36900 | 10 | — | 0490-tools-2.js |
| prHow | 36912 | 1 | — | 0490-tools-2.js |
| unitSheet | 36915 | 10 | — | 0490-tools-2.js |
| newestLine | 36928 | 1 | — | 0490-tools-2.js |
| openToolId | 36929 | 1 | — | 0490-tools-2.js |
| open3dTry | 36931 | 7 | — | 0490-tools-2.js |
| needLine | 36938 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36939 | 36 | — | 0490-tools-2.js |
| openAppCard | 36975 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36994 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36999 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37007 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37017 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37051 | 8 | — | 0500-lists.js |
| openLists | 37059 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37083 | 2 | — | 0510-result-actions.js |
| copyActs | 37085 | 1 | — | 0510-result-actions.js |
| valueSheet | 37086 | 6 | — | 0510-result-actions.js |
| resultSheet | 37100 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37113 | 7 | — | 0510-result-actions.js |
| keepResult | 37128 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37138 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37319 | 23 | — | 0520-settings.js |
| openSettings | 37342 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37550 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37592 | 1 | — | 0520-settings.js |
| updateChips | 37593 | 12 | — | 0520-settings.js |
| fitBar | 37613 | 6 | — | 0520-settings.js |
| fitEntry | 37638 | 33 | — | 0520-settings.js |
| fieldInSight | 37673 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37683 | 10 | — | 0520-settings.js |
| precisionOther | 37694 | 6 | — | 0520-settings.js |
| cycle | 37700 | 7 | — | 0520-settings.js |
| quickNow | 37711 | 1 | — | 0520-settings.js |
| quickSheet | 37712 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37734 | 6 | — | 0520-settings.js |
| saveSettings | 37745 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37763 | 5 | — | 0530-about.js |
| shareApp | 37769 | 6 | — | 0530-about.js |
| sendFeedback | 37777 | 9 | — | 0530-about.js |
| openAbout | 37786 | 53 | — | 0530-about.js |
| loadLicenses | 37840 | 10 | — | 0530-about.js |
| openLicenses | 37850 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37879 | 1 | — | 0540-pro.js |
| proPrompt | 37885 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37922 | 5 | — | 0540-pro.js |
| openTerms | 37930 | 1 | — | 0540-pro.js |
| cautionLine | 37936 | 4 | — | 0540-pro.js |
| joinSentences | 37941 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37946 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37958 | 1 | — | 0540-pro.js |
| PRO_LINE | 37960 | 24 | — | 0540-pro.js |
| PRO_INFO | 37985 | 32 | — | 0540-pro.js |
| proFeatures | 38021 | 7 | — | 0540-pro.js |
| proIco | 38051 | 6 | — | 0540-pro.js |
| freeFeatures | 38058 | 6 | — | 0540-pro.js |
| openPro | 38064 | 7 | — | 0540-pro.js |
| proStrip | 38075 | 18 | — | 0540-pro.js |
| fillPro | 38093 | 78 | — | 0540-pro.js |
| buyPro | 38171 | 4 | — | 0540-pro.js |
| restorePro | 38175 | 5 | — | 0540-pro.js |
| proChanged | 38181 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38197 | 30 | — | 0550-export.js |
| plainNumber | 38232 | 4 | — | 0550-export.js |
| clearHistImport | 38244 | 4 | histImport | 0550-export.js |
| importHistory | 38248 | 6 | histImport | 0550-export.js |
| csvContext | 38269 | 6 | — | 0550-export.js |
| readContext | 38275 | 13 | — | 0550-export.js |
| mapSnapshot | 38288 | 1 | — | 0550-export.js |
| fitFormOk | 38293 | 1 | — | 0550-export.js |
| histArith | 38294 | 1 | — | 0550-export.js |
| histValueOk | 38295 | 1 | — | 0550-export.js |
| saysExact | 38298 | 1 | — | 0550-export.js |
| keptValueOk | 38299 | 1 | — | 0550-export.js |
| histDec | 38307 | 1 | — | 0550-export.js |
| histStale | 38318 | 1 | — | 0550-export.js |
| histOwn | 38320 | 1 | — | 0550-export.js |
| histKindCell | 38321 | 1 | — | 0550-export.js |
| histValueCell | 38329 | 1 | — | 0550-export.js |
| histSolFits | 38332 | 9 | — | 0550-export.js |
| histValueFits | 38344 | 21 | — | 0550-export.js |
| histToolFromFile | 38369 | 15 | — | 0550-export.js |
| exprForm | 38388 | 1 | — | 0550-export.js |
| histKeyExpr | 38389 | 1 | — | 0550-export.js |
| histFromComma | 38391 | 7 | — | 0550-export.js |
| histFromFile | 38402 | 6 | — | 0550-export.js |
| histExprFromFile | 38411 | 4 | — | 0550-export.js |
| histMinute | 38417 | 1 | — | 0550-export.js |
| histFileSame | 38430 | 23 | — | 0550-export.js |
| histAnswerKey | 38456 | 6 | — | 0550-export.js |
| histSameLine | 38465 | 2 | — | 0550-export.js |
| renumberRead | 38471 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38486 | 6 | — | 0550-export.js |
| parseHistoryFile | 38493 | 102 | — | 0550-export.js |
| histCsvKey | 38620 | 1 | — | 0550-export.js |
| readHistoryFile | 38629 | 85 | histPinned | 0550-export.js |
| historyFileText | 38718 | 1 | — | 0550-export.js |
| exportHistory | 38721 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38745 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38750 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38758 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38768 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38774 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38783 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38801 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38831 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38854 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38866 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38877 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38918 | 7 | — | 0570-back-pause.js |
| resetKeys | 38929 | 5 | — | 0570-back-pause.js |
| resetSheet | 38934 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38959 | 12 | — | 0570-back-pause.js |
| undoReady | 38973 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38977 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38979 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38982 | 7 | — | 0570-back-pause.js |
| resetAll | 38989 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39019 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39028 | 23 | — | 0570-back-pause.js |
| defsOf | 39051 | 1 | — | 0570-back-pause.js |
| namesGone | 39053 | 10 | — | 0570-back-pause.js |
| putBackLater | 39066 | 7 | — | 0570-back-pause.js |
| lostSheet | 39075 | 10 | — | 0570-back-pause.js |
| resetUndo | 39085 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39146 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39155 | 4 | — | 0570-back-pause.js |
| plainObj | 39159 | 1 | — | 0570-back-pause.js |
| keptInner | 39161 | 1 | — | 0570-back-pause.js |
| nameOk | 39163 | 1 | — | 0570-back-pause.js |
| textOk | 39164 | 1 | — | 0570-back-pause.js |
| defVarOk | 39165 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39166 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39169 | 2 | — | 0570-back-pause.js |
| backupValue | 39172 | 57 | — | 0570-back-pause.js |
| backupCheck | 39232 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39281 | 4 | — | 0570-back-pause.js |
| utf8Size | 39306 | 10 | — | 0570-back-pause.js |
| megabytes | 39316 | 1 | — | 0570-back-pause.js |
| groupedInt | 39317 | 1 | — | 0570-back-pause.js |
| backupOver | 39319 | 35 | — | 0570-back-pause.js |
| backupData | 39355 | 24 | — | 0570-back-pause.js |
| backupExport | 39379 | 31 | — | 0570-back-pause.js |
| backupSaved | 39411 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39425 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39443 | 13 | — | 0570-back-pause.js |
| backupArrived | 39457 | 7 | — | 0570-back-pause.js |
| backupSheet | 39465 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39495 | 1 | — | 0570-back-pause.js |
| defineEach | 39497 | 13 | — | 0570-back-pause.js |
| backupApply | 39510 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39561 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39562 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39595 | 3 | — | 0580-boot.js |
| activeSkin | 39598 | 1 | — | 0580-boot.js |
| skinFace | 39600 | 6 | — | 0580-boot.js |
| openSettingAt | 39607 | 8 | — | 0580-boot.js |
| openThemes | 39616 | 5 | — | 0580-boot.js |
| closeSkinTip | 39626 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39627 | 21 | skinTip | 0580-boot.js |
| tellBars | 39651 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39661 | 7 | — | 0580-boot.js |
| addKeyHint | 39669 | 4 | — | 0580-boot.js |
| syncKeyHints | 39673 | 6 | — | 0580-boot.js |
| fitKeyHints | 39681 | 13 | — | 0580-boot.js |
| applyTheme | 39695 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39726 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39751 | 18 | — | 0580-boot.js |
| chooseLanguage | 39772 | 5 | — | 0580-boot.js |
| langAutoLabel | 39778 | 5 | — | 0580-boot.js |
| langAutoNote | 39783 | 1 | — | 0580-boot.js |
| setLanguage | 39784 | 27 | — | 0580-boot.js |
| laterScript | 39840 | 23 | — | 0580-boot.js |
| holdTaps | 39865 | 18 | — | 0580-boot.js |
| readKatex | 39884 | 19 | — | 0580-boot.js |
| wordsMoved | 39907 | 7 | — | 0580-boot.js |
| afterStart | 39914 | 1 | — | 0580-boot.js |
| boot | 39915 | 38 | — | 0580-boot.js |
| startEngine | 39955 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39957 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40004 | 7 | — | 0580-boot.js |
