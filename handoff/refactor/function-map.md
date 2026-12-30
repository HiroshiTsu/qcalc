# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,828、ページの関数の一番上の関数 1,830、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25018 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33338 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32333 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26453 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5946 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34263 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24762 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27908 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30095 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15060 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37136 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18470 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27123 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23847 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9906 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21153 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35421 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22840 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21925 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18693 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12441 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23639 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31926 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28349 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19257 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35112 | 146 | tools | 0480-tools-1.js |
| revShells | 17949 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18213 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5244 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15764 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12611 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2884 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11646 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2445 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28530 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9041 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28656 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32205 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13801 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39352 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5868 | 4 | 2 | commit, commitWork |
| stopping | 5868 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39417 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3693 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5868 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13122 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13801 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38035 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38657 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3693 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2445 | 6 | 1 | applyDualKeys |
| rpnKeys | 2404 | 5 | 1 | buildKeypad |
| digitsSeen | 29504 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37547 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3693 | 2 | 1 | exprChanged |
| busyTimer | 5868 | 2 | 1 | commitWork |
| flashTimer | 6239 | 2 | 1 | flashRecorded |
| iRad | 16179 | 2 | 1 | computeCurveSolid |
| engineError | 37547 | 2 | 1 | tryEngine |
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
| makeKey | 2265 | 46 | — | 0080-elements-1.js |
| bindPress | 2314 | 25 | — | 0080-elements-1.js |
| openVarPop | 2342 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2354 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2360 | 1 | — | 0080-elements-1.js |
| symPage | 2364 | 23 | — | 0080-elements-1.js |
| symFields | 2388 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2405 | 36 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2447 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2470 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2471 | 12 | — | 0080-elements-1.js |
| setPage | 2483 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2496 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2509 | 9 | — | 0080-elements-1.js |
| progOn | 2529 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2530 | 4 | — | 0080-elements-1.js |
| progType | 2535 | 7 | — | 0080-elements-1.js |
| progInt | 2543 | 5 | — | 0080-elements-1.js |
| progParts | 2548 | 11 | — | 0080-elements-1.js |
| progBand | 2560 | 10 | progEl | 0080-elements-1.js |
| progSave | 2570 | 1 | — | 0080-elements-1.js |
| rpnClean | 2586 | 10 | — | 0080-elements-1.js |
| rpnItem | 2597 | 8 | — | 0080-elements-1.js |
| rpnLine | 2606 | 1 | — | 0080-elements-1.js |
| rpnFill | 2608 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2615 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2622 | 1 | — | 0080-elements-1.js |
| rpnSave | 2624 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2625 | 1 | — | 0080-elements-1.js |
| rpnKey | 2629 | 7 | — | 0080-elements-1.js |
| rpnArg | 2639 | 14 | — | 0080-elements-1.js |
| rpnWork | 2656 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2666 | 1 | — | 0080-elements-1.js |
| rpnTake | 2667 | 16 | — | 0080-elements-1.js |
| rpnOp | 2683 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2708 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2719 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2730 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2736 | 7 | — | 0080-elements-1.js |
| rpnShown | 2747 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2760 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2789 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2792 | 6 | — | 0080-elements-1.js |
| progRefresh | 2799 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2804 | 37 | — | 0080-elements-1.js |
| stepArrow | 2844 | 1 | — | 0080-elements-1.js |
| setExpr | 2876 | 5 | — | 0080-elements-1.js |
| nfOpts | 2885 | 1 | — | 0080-elements-1.js |
| tgt | 2889 | 1 | — | 0080-elements-1.js |
| boxed | 2889 | 1 | — | 0080-elements-1.js |
| targetChanged | 2892 | 1 | — | 0080-elements-1.js |
| boxSelected | 2894 | 1 | — | 0080-elements-1.js |
| stepOver | 2896 | 1 | — | 0080-elements-1.js |
| insert | 2897 | 41 | — | 0080-elements-1.js |
| naturalKey | 2943 | 17 | — | 0080-elements-1.js |
| naturalMove | 2962 | 11 | — | 0080-elements-1.js |
| mlOn | 2981 | 1 | — | 0080-elements-1.js |
| mlSetup | 2991 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3022 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3024 | 1 | — | 0080-elements-1.js |
| mlFromField | 3028 | 22 | — | 0080-elements-1.js |
| mlPlain | 3050 | 5 | — | 0080-elements-1.js |
| mlChanged | 3057 | 9 | — | 0080-elements-1.js |
| mlText | 3066 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3067 | 2 | — | 0080-elements-1.js |
| mlWords | 3070 | 5 | — | 0080-elements-1.js |
| mlInsert | 3076 | 15 | — | 0080-elements-1.js |
| mlAction | 3092 | 8 | — | 0080-elements-1.js |
| action | 3100 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3191 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3305 | 14 | — | 0080-elements-1.js |
| autosize | 3319 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3341 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3348 | 15 | — | 0080-elements-1.js |
| revealX | 3363 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3386 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3425 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3426 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3462 | 1 | — | 0086-key-modes.js |
| kmParen | 3464 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3470 | 5 | — | 0086-key-modes.js |
| kmBuild | 3475 | 12 | — | 0086-key-modes.js |
| firstModes | 3496 | 5 | — | 0086-key-modes.js |
| kmTitle | 3509 | 1 | — | 0086-key-modes.js |
| kmChoose | 3510 | 5 | — | 0086-key-modes.js |
| kmSet | 3515 | 5 | — | 0086-key-modes.js |
| kmSync | 3521 | 24 | — | 0086-key-modes.js |
| kmLeave | 3546 | 1 | — | 0086-key-modes.js |
| focusExpr | 3547 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3561 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3581 | 9 | — | 0090-elements-2.js |
| givenRead | 3597 | 61 | — | 0090-elements-2.js |
| stopped | 3659 | 1 | — | 0090-elements-2.js |
| partOnly | 3661 | 14 | — | 0090-elements-2.js |
| leftOver | 3676 | 4 | — | 0090-elements-2.js |
| normalizeField | 3683 | 7 | — | 0090-elements-2.js |
| draftNow | 3695 | 1 | — | 0090-elements-2.js |
| syncTyping | 3736 | 1 | — | 0090-elements-2.js |
| widthsNow | 3741 | 1 | — | 0090-elements-2.js |
| exprChanged | 3744 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3768 | 1 | — | 0090-elements-2.js |
| asRead | 3769 | 1 | — | 0090-elements-2.js |
| treeProblem | 3789 | 30 | — | 0090-elements-2.js |
| isOpen | 3820 | 1 | — | 0090-elements-2.js |
| updateMathView | 3824 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3857 | 9 | — | 0090-elements-2.js |
| mathMarks | 3869 | 9 | — | 0090-elements-2.js |
| naturalSource | 3884 | 8 | — | 0090-elements-2.js |
| revealAt | 3892 | 10 | — | 0090-elements-2.js |
| revealIn | 3903 | 5 | — | 0090-elements-2.js |
| inputNotes | 3954 | 72 | — | 0090-elements-2.js |
| withNotes | 4028 | 10 | — | 0090-elements-2.js |
| previewFor | 4040 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4065 | 9 | — | 0090-elements-2.js |
| previewRefs | 4077 | 9 | — | 0090-elements-2.js |
| stopPreview | 4088 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4089 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4128 | 17 | — | 0090-elements-2.js |
| resultOf | 4147 | 1 | — | 0090-elements-2.js |
| shownText | 4148 | 6 | — | 0090-elements-2.js |
| displayResult | 4154 | 7 | — | 0090-elements-2.js |
| typedAgain | 4165 | 5 | — | 0090-elements-2.js |
| copyResultText | 4170 | 5 | — | 0090-elements-2.js |
| latexOf | 4178 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4212 | 20 | — | 0090-elements-2.js |
| ungroupText | 4234 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4240 | 4 | — | 0090-elements-2.js |
| resultText | 4244 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4255 | 40 | — | 0090-elements-2.js |
| supText | 4308 | 1 | — | 0090-elements-2.js |
| topApprox | 4310 | 13 | — | 0090-elements-2.js |
| answerWords | 4326 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4334 | 1 | — | 0090-elements-2.js |
| solved | 4335 | 1 | — | 0090-elements-2.js |
| resultLines | 4344 | 7 | — | 0090-elements-2.js |
| hasUnits | 4352 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4360 | 7 | — | 0090-elements-2.js |
| numberNodes | 4370 | 41 | — | 0090-elements-2.js |
| plainInto | 4412 | 14 | — | 0090-elements-2.js |
| groupText | 4432 | 14 | — | 0090-elements-2.js |
| mathWords | 4450 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4514 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4545 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4582 | 13 | — | 0090-elements-2.js |
| showResult | 4596 | 9 | — | 0090-elements-2.js |
| nearFit | 4605 | 12 | — | 0090-elements-2.js |
| showOnly | 4617 | 20 | — | 0090-elements-2.js |
| showReply | 4637 | 1 | — | 0090-elements-2.js |
| fitLines | 4640 | 37 | — | 0090-elements-2.js |
| isMathWord | 4680 | 1 | — | 0090-elements-2.js |
| mathResult | 4683 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4898 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4899 | 6 | — | 0090-elements-2.js |
| argName | 4985 | 8 | — | 0090-elements-2.js |
| argNames | 4993 | 1 | — | 0090-elements-2.js |
| kindText | 4994 | 7 | — | 0090-elements-2.js |
| lineMessage | 5004 | 1 | — | 0090-elements-2.js |
| localMessage | 5005 | 1 | — | 0090-elements-2.js |
| engineMessage | 5006 | 16 | — | 0090-elements-2.js |
| sayable | 5030 | 1 | — | 0090-elements-2.js |
| POLE | 5031 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5032 | 1 | — | 0090-elements-2.js |
| typedCall | 5034 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5038 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5049 | 1 | — | 0100-giac-1.js |
| casKind | 5053 | 4 | — | 0100-giac-1.js |
| lateReply | 5057 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5059 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5072 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5073 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5083 | 7 | — | 0100-giac-1.js |
| casHint | 5091 | 13 | — | 0100-giac-1.js |
| casLoad | 5107 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5111 | 9 | — | 0100-giac-1.js |
| casFailText | 5122 | 1 | — | 0100-giac-1.js |
| casPlain | 5129 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5130 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5135 | 6 | — | 0100-giac-1.js |
| casChecks | 5144 | 1 | — | 0100-giac-1.js |
| casSame | 5145 | 1 | — | 0100-giac-1.js |
| casClose | 5145 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5146 | 1 | — | 0100-giac-1.js |
| casCheck | 5146 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5153 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5183 | 21 | — | 0100-giac-1.js |
| casAngled | 5209 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5215 | 16 | — | 0100-giac-1.js |
| casSigned | 5234 | 9 | — | 0100-giac-1.js |
| casTry | 5244 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5392 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5415 | 65 | — | 0100-giac-1.js |
| whyNone | 5481 | 6 | — | 0100-giac-1.js |
| topArgs | 5488 | 10 | — | 0100-giac-1.js |
| orderNote | 5500 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5503 | 1 | — | 0100-giac-1.js |
| engineForm | 5504 | 1 | — | 0100-giac-1.js |
| exactAgain | 5515 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5526 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5564 | 15 | — | 0100-giac-1.js |
| quantityName | 5579 | 1 | — | 0100-giac-1.js |
| dimText | 5581 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5593 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5603 | 11 | — | 0100-giac-1.js |
| targetOf | 5615 | 19 | — | 0100-giac-1.js |
| dimSum | 5635 | 1 | — | 0100-giac-1.js |
| powersOf | 5636 | 1 | — | 0100-giac-1.js |
| sourceOf | 5638 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5657 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5658 | 1 | — | 0100-giac-1.js |
| otherKind | 5659 | 1 | — | 0100-giac-1.js |
| nearKind | 5662 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5720 | 25 | — | 0100-giac-1.js |
| showPreview | 5753 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5763 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5764 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5765 | 39 | — | 0100-giac-1.js |
| inchHint | 5807 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5821 | 1 | — | 0100-giac-1.js |
| symbolNote | 5824 | 21 | — | 0100-giac-1.js |
| inNote | 5846 | 4 | — | 0100-giac-1.js |
| inchNote | 5850 | 10 | — | 0100-giac-1.js |
| cutMessage | 5861 | 6 | — | 0100-giac-1.js |
| STARTING | 5868 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5883 | 1 | — | 0100-giac-1.js |
| fieldStep | 5884 | 1 | — | 0100-giac-1.js |
| later | 5885 | 1 | — | 0100-giac-1.js |
| waits | 5886 | 1 | — | 0100-giac-1.js |
| commit | 5907 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5926 | 5 | — | 0100-giac-1.js |
| unanswered | 5933 | 7 | — | 0100-giac-1.js |
| exactCame | 5943 | 3 | — | 0100-giac-1.js |
| commitWork | 5946 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6231 | 1 | — | 0100-giac-1.js |
| keptStale | 6232 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6236 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6240 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6251 | 11 | — | 0100-giac-1.js |
| keepLine | 6262 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6303 | 20 | — | 0100-giac-1.js |
| releaseKept | 6325 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6358 | 1 | — | 0100-giac-1.js |
| keptCut | 6365 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6416 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6441 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6474 | 16 | — | 0100-giac-1.js |
| definitionKept | 6492 | 23 | — | 0100-giac-1.js |
| definitionMade | 6515 | 11 | — | 0100-giac-1.js |
| setInput | 6526 | 13 | — | 0100-giac-1.js |
| hasAns | 6545 | 1 | — | 0110-giac-2.js |
| ansResolved | 6546 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6567 | 7 | — | 0110-giac-2.js |
| announce | 6599 | 7 | — | 0110-giac-2.js |
| formBoxes | 6632 | 1 | — | 0110-giac-2.js |
| cfRow | 6634 | 1 | — | 0110-giac-2.js |
| cfCol | 6635 | 1 | — | 0110-giac-2.js |
| cfOp | 6636 | 1 | — | 0110-giac-2.js |
| cfBig | 6637 | 1 | — | 0110-giac-2.js |
| cfT | 6638 | 1 | — | 0110-giac-2.js |
| cfLbl | 6639 | 1 | — | 0110-giac-2.js |
| textWidth | 6739 | 1 | — | 0110-giac-2.js |
| cfTeX | 6741 | 1 | — | 0110-giac-2.js |
| renderTeX | 6742 | 4 | — | 0110-giac-2.js |
| scanBox | 6750 | 11 | — | 0110-giac-2.js |
| boxText | 6762 | 5 | — | 0110-giac-2.js |
| asUnknown | 6770 | 5 | — | 0110-giac-2.js |
| formUnknown | 6778 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6780 | 9 | — | 0110-giac-2.js |
| formVar | 6790 | 5 | — | 0110-giac-2.js |
| formValue | 6795 | 10 | — | 0110-giac-2.js |
| eqNames | 6806 | 4 | — | 0110-giac-2.js |
| countEq | 6810 | 1 | — | 0110-giac-2.js |
| formProblems | 6812 | 36 | — | 0110-giac-2.js |
| formMissing | 6849 | 9 | — | 0110-giac-2.js |
| openForm | 6859 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6982 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7044 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7068 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7118 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7122 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7157 | 7 | — | 0110-giac-2.js |
| showCellPos | 7164 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7169 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7198 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7208 | 1 | — | 0110-giac-2.js |
| buildEquations | 7209 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7243 | 2 | — | 0110-giac-2.js |
| removeEquation | 7245 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7256 | 6 | — | 0110-giac-2.js |
| eqSide | 7263 | 5 | — | 0110-giac-2.js |
| solveExpr | 7268 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7282 | 4 | — | 0110-giac-2.js |
| closeForm | 7286 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7298 | 4 | — | 0110-giac-2.js |
| focusBox | 7305 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7314 | 11 | — | 0110-giac-2.js |
| formEnter | 7328 | 17 | — | 0110-giac-2.js |
| formChanged | 7345 | 68 | — | 0110-giac-2.js |
| revealResult | 7417 | 14 | — | 0110-giac-2.js |
| formInsert | 7432 | 16 | — | 0110-giac-2.js |
| formCalculate | 7448 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7481 | 8 | — | 0110-giac-2.js |
| formRestore | 7489 | 8 | — | 0110-giac-2.js |
| formRemember | 7498 | 19 | — | 0110-giac-2.js |
| keepDraft | 7520 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7525 | 5 | — | 0110-giac-2.js |
| formStep | 7531 | 14 | — | 0110-giac-2.js |
| formClear | 7545 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7556 | 23 | — | 0110-giac-2.js |
| matrixCells | 7580 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7590 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7603 | 8 | — | 0110-giac-2.js |
| tableIn | 7620 | 18 | — | 0110-giac-2.js |
| splitRow | 7638 | 1 | — | 0110-giac-2.js |
| pasteValue | 7654 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7662 | 10 | — | 0110-giac-2.js |
| pastedValues | 7673 | 7 | — | 0110-giac-2.js |
| pastedCells | 7681 | 8 | — | 0110-giac-2.js |
| pasteText | 7691 | 6 | — | 0110-giac-2.js |
| clipApi | 7700 | 1 | — | 0110-giac-2.js |
| clipShow | 7703 | 4 | — | 0110-giac-2.js |
| clipLook | 7707 | 8 | — | 0110-giac-2.js |
| clipPaste | 7715 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7728 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7797 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7806 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7835 | 27 | — | 0110-giac-2.js |
| parseBlock | 7863 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7877 | 21 | — | 0110-giac-2.js |
| formPaste | 7898 | 28 | — | 0110-giac-2.js |
| splitTop | 7928 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7939 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7982 | 9 | — | 0110-giac-2.js |
| hasX | 7997 | 1 | — | 0110-giac-2.js |
| r6 | 7998 | 1 | — | 0110-giac-2.js |
| eqVars | 7999 | 4 | — | 0110-giac-2.js |
| formGraphable | 8003 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8023 | 12 | — | 0110-giac-2.js |
| around | 8035 | 1 | — | 0110-giac-2.js |
| pairText | 8037 | 1 | — | 0110-giac-2.js |
| formGraph | 8038 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8122 | 11 | — | 0120-giac-3.js |
| plotSystem | 8134 | 15 | — | 0120-giac-3.js |
| matrixRows | 8160 | 15 | — | 0120-giac-3.js |
| graphRoute | 8175 | 39 | — | 0120-giac-3.js |
| graphOf | 8214 | 23 | — | 0120-giac-3.js |
| graphLabel | 8238 | 2 | — | 0120-giac-3.js |
| plottable | 8245 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8254 | 1 | — | 0120-giac-3.js |
| beforeClose | 8256 | 4 | — | 0120-giac-3.js |
| selectBox | 8262 | 17 | — | 0120-giac-3.js |
| firstPart | 8281 | 1 | — | 0120-giac-3.js |
| referenceParts | 8295 | 1 | — | 0120-giac-3.js |
| referenceText | 8296 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8297 | 1 | — | 0120-giac-3.js |
| lineRefs | 8299 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8300 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8327 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8349 | 1 | — | 0120-giac-3.js |
| asValue | 8352 | 1 | — | 0120-giac-3.js |
| refsPut | 8354 | 23 | — | 0120-giac-3.js |
| putAns | 8383 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8394 | 1 | — | 0120-giac-3.js |
| isOwnName | 8405 | 1 | — | 0120-giac-3.js |
| ansApart | 8406 | 1 | — | 0120-giac-3.js |
| ansFixed | 8407 | 12 | — | 0120-giac-3.js |
| ansNot | 8419 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8433 | 1 | — | 0120-giac-3.js |
| hasConstant | 8466 | 4 | — | 0120-giac-3.js |
| rowValue | 8471 | 9 | — | 0120-giac-3.js |
| wrapValue | 8485 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8488 | 7 | — | 0120-giac-3.js |
| roundHowText | 8496 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8502 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8508 | 1 | — | 0120-giac-3.js |
| sureZeros | 8513 | 6 | — | 0120-giac-3.js |
| endsOf | 8520 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8524 | 1 | — | 0120-giac-3.js |
| farFrom | 8526 | 8 | — | 0120-giac-3.js |
| halfUlp | 8535 | 1 | — | 0120-giac-3.js |
| keptValue | 8543 | 11 | — | 0120-giac-3.js |
| applyUnc | 8556 | 1 | — | 0120-giac-3.js |
| settlePM | 8561 | 1 | — | 0120-giac-3.js |
| settleUnc | 8566 | 24 | — | 0120-giac-3.js |
| pmRight | 8607 | 1 | — | 0120-giac-3.js |
| lossKind | 8608 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8623 | 1 | — | 0120-giac-3.js |
| lossFound | 8627 | 18 | — | 0120-giac-3.js |
| settleLoss | 8647 | 35 | — | 0120-giac-3.js |
| lossPreview | 8684 | 6 | — | 0120-giac-3.js |
| decParts | 8692 | 1 | — | 0120-giac-3.js |
| sigDigits | 8694 | 1 | — | 0120-giac-3.js |
| roundSig | 8696 | 1 | — | 0120-giac-3.js |
| decAgree | 8698 | 1 | — | 0120-giac-3.js |
| curPrecision | 8700 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8704 | 1 | — | 0120-giac-3.js |
| ansBack | 8720 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8737 | 1 | — | 0120-giac-3.js |
| bigGet | 8743 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8746 | 1 | — | 0120-giac-3.js |
| bigTried | 8747 | 1 | — | 0120-giac-3.js |
| hpGet | 8748 | 1 | — | 0120-giac-3.js |
| selUnc | 8752 | 5 | — | 0120-giac-3.js |
| lineUsable | 8758 | 1 | — | 0120-giac-3.js |
| refApprox | 8760 | 7 | — | 0120-giac-3.js |
| refineRefs | 8771 | 36 | — | 0120-giac-3.js |
| askExact | 8817 | 8 | — | 0120-giac-3.js |
| askValue | 8825 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8841 | 23 | — | 0120-giac-3.js |
| knowSure | 8866 | 26 | — | 0120-giac-3.js |
| sureRefs | 8893 | 6 | — | 0120-giac-3.js |
| lineAgain | 8904 | 1 | — | 0120-giac-3.js |
| ungrouped | 8905 | 1 | — | 0120-giac-3.js |
| bigExact | 8906 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8947 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8959 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8965 | 4 | — | 0120-giac-3.js |
| insertResult | 8970 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9008 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9017 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9019 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9025 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9026 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9034 | 1 | — | 0120-giac-3.js |
| renderHistory | 9042 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9081 | 6 | — | 0120-giac-3.js |
| drawOlder | 9087 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9104 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9108 | 12 | — | 0120-giac-3.js |
| historyItem | 9121 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9185 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9211 | 16 | — | 0120-giac-3.js |
| oneItems | 9234 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9235 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9236 | 11 | — | 0120-giac-3.js |
| oneLines | 9247 | 14 | — | 0120-giac-3.js |
| edgeFade | 9263 | 6 | — | 0120-giac-3.js |
| fadeSel | 9273 | 1 | — | 0120-giac-3.js |
| fadesIn | 9274 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9287 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9300 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9334 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9356 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9357 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9365 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9400 | 1 | — | 0120-giac-3.js |
| historyMenu | 9401 | 93 | — | 0120-giac-3.js |
| functionOfX | 9496 | 8 | — | 0120-giac-3.js |
| outerParens | 9505 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9520 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9579 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9589 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9601 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9616 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9621 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9634 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9636 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9649 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9652 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9673 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9679 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9680 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9687 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9717 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9718 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9722 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9740 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9858 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9906 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10095 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10157 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10192 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10213 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11327 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11341 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11344 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11351 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11368 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11372 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11373 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11385 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11395 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11457 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11497 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11630 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11667 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11674 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11675 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11687 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11688 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11689 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11690 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11696 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11725 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11737 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11744 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11760 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11814 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11855 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11864 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11873 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11882 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11892 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11908 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11916 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11922 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11938 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11942 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11954 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11955 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11957 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11960 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11966 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 11982 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11983 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11985 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11992 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12013 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12024 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12035 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12058 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12068 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12078 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12085 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12093 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12094 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12143 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12147 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12159 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12213 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12225 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12243 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12244 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12245 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12245 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12245 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12249 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12260 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12261 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12267 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12284 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12291 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12302 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12310 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12338 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12340 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12354 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12369 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12402 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12416 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12423 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12424 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12436 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12441 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12603 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12613 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12631 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12640 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12661 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12667 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12688 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12694 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12704 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12719 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12752 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12757 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12796 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12824 | 4 | — | 0150-a-line-of-the.js |
| layers | 12828 | 17 | — | 0150-a-line-of-the.js |
| panel | 12847 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12892 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12967 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12998 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13015 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13066 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13096 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13123 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13128 | 14 | — | 0160-examples.js |
| runStarter | 13142 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13152 | 1 | — | 0160-examples.js |
| useExample | 13294 | 4 | — | 0160-examples.js |
| openExamples | 13298 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13334 | 8 | — | 0170-catalogs.js |
| readCatalog | 13349 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13415 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13423 | 7 | — | 0170-catalogs.js |
| catName | 13471 | 1 | — | 0170-catalogs.js |
| openCatalog | 13641 | 67 | — | 0170-catalogs.js |
| localName | 13713 | 8 | — | 0170-catalogs.js |
| catalogRow | 13721 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13761 | 6 | — | 0170-catalogs.js |
| argSep | 13769 | 1 | — | 0170-catalogs.js |
| syntaxText | 13770 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13781 | 4 | — | 0170-catalogs.js |
| useItem | 13785 | 5 | — | 0170-catalogs.js |
| unitText | 13828 | 5 | — | 0170-catalogs.js |
| loadSugData | 13833 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13840 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13868 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13884 | 15 | — | 0170-catalogs.js |
| unitsIn | 13901 | 14 | — | 0170-catalogs.js |
| unitNote | 13915 | 1 | — | 0170-catalogs.js |
| conversionChips | 13955 | 13 | — | 0170-catalogs.js |
| nameChips | 13970 | 40 | — | 0170-catalogs.js |
| unitCategory | 14011 | 4 | — | 0170-catalogs.js |
| showSuggest | 14015 | 11 | — | 0170-catalogs.js |
| applySuggest | 14027 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14053 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14095 | 62 | — | 0170-catalogs.js |
| argContext | 14163 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14181 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14218 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14250 | 1 | — | 0180-plot.js |
| topParts | 14252 | 12 | — | 0180-plot.js |
| topEquals | 14265 | 9 | — | 0180-plot.js |
| polarText | 14275 | 1 | — | 0180-plot.js |
| lineItems | 14277 | 28 | — | 0180-plot.js |
| equal2dKey | 14309 | 1 | — | 0180-plot.js |
| equal2dFor | 14310 | 9 | — | 0180-plot.js |
| plotItems | 14319 | 7 | — | 0180-plot.js |
| itemDefines | 14329 | 1 | — | 0180-plot.js |
| boxKind | 14344 | 1 | — | 0180-plot.js |
| tRange | 14346 | 1 | — | 0180-plot.js |
| sampleCurve | 14348 | 28 | — | 0180-plot.js |
| marchCells | 14378 | 48 | — | 0180-plot.js |
| gridAxis | 14426 | 1 | — | 0180-plot.js |
| computeImplicit | 14428 | 50 | — | 0180-plot.js |
| implicitWindow | 14479 | 8 | — | 0180-plot.js |
| shownExpr | 14490 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14502 | 1 | — | 0190-sliders.js |
| fkLetters | 14505 | 4 | — | 0190-sliders.js |
| sliderLetters | 14509 | 10 | — | 0190-sliders.js |
| withSliders | 14520 | 4 | — | 0190-sliders.js |
| sliderOf | 14527 | 9 | — | 0190-sliders.js |
| sliderSet | 14536 | 5 | — | 0190-sliders.js |
| sliderValues | 14541 | 5 | — | 0190-sliders.js |
| sliderShown | 14546 | 1 | — | 0190-sliders.js |
| sliderBox | 14549 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14677 | 22 | — | 0190-sliders.js |
| sliderGif | 14701 | 39 | — | 0190-sliders.js |
| frameWithBand | 14741 | 12 | — | 0190-sliders.js |
| closedCurve | 14755 | 6 | — | 0190-sliders.js |
| selfCrossings | 14767 | 35 | — | 0190-sliders.js |
| crossesItself | 14802 | 40 | — | 0190-sliders.js |
| polarCover | 14851 | 42 | — | 0190-sliders.js |
| overlapShare | 14893 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14933 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14964 | 1 | — | 0190-sliders.js |
| curveValue | 14965 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14986 | 23 | — | 0190-sliders.js |
| computeCurves | 15009 | 12 | — | 0190-sliders.js |
| curvesBox | 15022 | 8 | — | 0190-sliders.js |
| drawCurves | 15030 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15050 | 10 | — | 0190-sliders.js |
| openPlot | 15060 | 213 | — | 0190-sliders.js |
| openPlotWith | 15281 | 30 | — | 0190-sliders.js |
| askEngine | 15316 | 4 | — | 0190-sliders.js |
| askNumber | 15325 | 4 | — | 0190-sliders.js |
| askText | 15331 | 1 | — | 0190-sliders.js |
| withoutC | 15335 | 8 | — | 0190-sliders.js |
| applyPending | 15344 | 45 | — | 0190-sliders.js |
| compute | 15389 | 98 | — | 0190-sliders.js |
| autoView | 15487 | 50 | — | 0190-sliders.js |
| ctlRoom | 15538 | 4 | — | 0190-sliders.js |
| withoutRoom | 15543 | 5 | — | 0190-sliders.js |
| gifRoom | 15549 | 5 | — | 0190-sliders.js |
| niceStep | 15554 | 6 | — | 0190-sliders.js |
| fmt | 15561 | 7 | — | 0190-sliders.js |
| gridValues | 15570 | 8 | — | 0190-sliders.js |
| viewOk | 15579 | 4 | — | 0190-sliders.js |
| draw | 15583 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15694 | 27 | — | 0190-sliders.js |
| shortValue | 15723 | 10 | — | 0190-sliders.js |
| zoom | 15733 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15764 | 134 | — | 0190-sliders.js |
| showPoint | 15898 | 22 | — | 0190-sliders.js |
| setItems | 15921 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15953 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16001 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16002 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16007 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16026 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16030 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16031 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16046 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16075 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16089 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16114 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16183 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16189 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16201 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16215 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16221 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16230 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16256 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16274 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16298 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16310 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16322 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16332 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16352 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16375 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16385 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16399 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16425 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16427 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16433 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16457 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16477 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16500 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16506 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16514 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16536 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16567 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16573 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16583 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16615 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16635 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16637 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16647 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16665 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16673 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16682 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16712 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16724 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16737 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16739 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16744 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16750 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16751 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16753 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16754 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16761 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16771 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16779 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16831 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16852 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16857 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16865 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16880 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16912 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16981 | 65 | — | 0230-area.js |
| syncAreaBox | 17047 | 8 | — | 0230-area.js |
| setAreaOpen | 17057 | 11 | — | 0230-area.js |
| revToggled | 17070 | 11 | — | 0230-area.js |
| revFailed | 17089 | 6 | — | 0230-area.js |
| revLit | 17095 | 1 | — | 0230-area.js |
| revTo3d | 17096 | 25 | — | 0230-area.js |
| revHint | 17123 | 13 | — | 0230-area.js |
| revReady | 17138 | 7 | — | 0230-area.js |
| buildShapes | 17149 | 27 | — | 0230-area.js |
| buildShapes2d | 17176 | 1 | — | 0230-area.js |
| drawShape2d | 17179 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17191 | 23 | — | 0230-area.js |
| areaG | 17214 | 1 | — | 0230-area.js |
| areaTyped | 17218 | 1 | — | 0230-area.js |
| areaPairChanged | 17219 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17291 | 16 | — | 0230-area.js |
| findCrossings | 17311 | 52 | — | 0230-area.js |
| crossingsOver | 17366 | 12 | — | 0230-area.js |
| short | 17379 | 1 | — | 0230-area.js |
| splitRoots | 17381 | 8 | — | 0230-area.js |
| computeArea | 17392 | 12 | — | 0230-area.js |
| areaNotDrawn | 17405 | 10 | — | 0230-area.js |
| areaKey | 17416 | 4 | — | 0230-area.js |
| showAreaMode | 17420 | 7 | — | 0230-area.js |
| setAreaMode | 17427 | 11 | — | 0230-area.js |
| revealArea | 17439 | 9 | — | 0230-area.js |
| computeAreaOnly | 17449 | 95 | — | 0230-area.js |
| seriesY | 17546 | 11 | — | 0230-area.js |
| drawArea | 17557 | 88 | — | 0230-area.js |
| fmtK | 17646 | 5 | — | 0230-area.js |
| revState | 17652 | 4 | — | 0230-area.js |
| revUndoable | 17656 | 12 | — | 0230-area.js |
| revRestore | 17668 | 7 | — | 0230-area.js |
| revOpen | 17676 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17695 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17696 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17698 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17703 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17715 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17718 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17731 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17746 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17795 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17802 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17809 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17820 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17843 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17864 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17878 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17888 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17892 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17947 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17949 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18095 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18122 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18213 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18359 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18391 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18404 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18420 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18421 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18423 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18435 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18448 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18455 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18459 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18470 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18676 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18693 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18859 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18877 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18880 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18904 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18924 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18931 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18956 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18969 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19035 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19148 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19183 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19196 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19226 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19248 | 1 | — | 0260-volume.js |
| shapeTo3d | 19250 | 7 | — | 0260-volume.js |
| buildVolume3d | 19257 | 146 | — | 0260-volume.js |
| volumeAuto | 19405 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19417 | 7 | — | 0260-volume.js |
| drawSphere | 19426 | 26 | — | 0260-volume.js |
| clearVolume | 19453 | 8 | — | 0260-volume.js |
| setVolumeShade | 19463 | 15 | — | 0260-volume.js |
| solidNow | 19486 | 7 | — | 0260-volume.js |
| showSolidValues | 19493 | 17 | — | 0260-volume.js |
| solidRefresh | 19511 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19516 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19523 | 30 | — | 0260-volume.js |
| volumeSetup | 19554 | 10 | — | 0260-volume.js |
| realRegion | 19574 | 10 | — | 0260-volume.js |
| findRealRegion | 19584 | 58 | — | 0260-volume.js |
| signChanges | 19643 | 9 | — | 0260-volume.js |
| polar | 19652 | 1 | — | 0260-volume.js |
| regionExpr | 19655 | 6 | — | 0260-volume.js |
| regionNumeric | 19663 | 10 | — | 0260-volume.js |
| regionDigits | 19674 | 1 | — | 0260-volume.js |
| regionExact | 19680 | 1 | — | 0260-volume.js |
| regionIntegral | 19683 | 8 | — | 0260-volume.js |
| aboutValue | 19692 | 1 | — | 0260-volume.js |
| computeVolume | 19695 | 32 | — | 0260-volume.js |
| encOffer | 19730 | 9 | — | 0260-volume.js |
| computeSurface | 19741 | 71 | — | 0260-volume.js |
| encD | 19835 | 1 | — | 0260-volume.js |
| encGrid | 19837 | 5 | — | 0260-volume.js |
| encParts | 19843 | 22 | — | 0260-volume.js |
| encEdge | 19867 | 14 | — | 0260-volume.js |
| nearSimples | 19882 | 12 | — | 0260-volume.js |
| nearSimple | 19894 | 1 | — | 0260-volume.js |
| shiftSq | 19896 | 1 | — | 0260-volume.js |
| encValues | 19898 | 1 | — | 0260-volume.js |
| encRound | 19900 | 39 | — | 0260-volume.js |
| encRect | 19941 | 33 | — | 0260-volume.js |
| encSum | 19976 | 28 | — | 0260-volume.js |
| encNumeric | 20006 | 6 | — | 0260-volume.js |
| encText | 20013 | 12 | — | 0260-volume.js |
| encExpr | 20027 | 13 | — | 0260-volume.js |
| encIntegral | 20042 | 20 | — | 0260-volume.js |
| encRegion | 20065 | 34 | — | 0260-volume.js |
| computeEnclosed | 20100 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20190 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20191 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20204 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20216 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20237 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20239 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20339 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20412 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20429 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20429 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20431 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20439 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20454 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20462 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20468 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20503 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20513 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20525 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20609 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20615 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20624 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20703 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20705 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20714 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20739 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20770 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20836 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20856 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20869 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20880 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20881 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20887 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20945 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20946 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20946 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20947 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20948 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20949 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20950 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20987 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21002 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21008 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21032 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21041 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21076 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21083 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21086 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21093 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21111 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21118 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21146 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21152 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21153 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21343 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21356 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21406 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21414 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21430 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21464 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21482 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21483 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21490 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21496 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21508 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21513 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21528 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21547 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21568 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21618 | 10 | — | 0290-3d-plot-1.js |
| labText | 21629 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21632 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21633 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21644 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21659 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21664 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21683 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21698 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21727 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21729 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21731 | 1 | — | 0290-3d-plot-1.js |
| digits | 21733 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21743 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21747 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21754 | 29 | — | 0290-3d-plot-1.js |
| digText | 21784 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21793 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21795 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21797 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21801 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21813 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21893 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21902 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21918 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21925 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22098 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22125 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22154 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22175 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22187 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22200 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22213 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22271 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22274 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22303 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22381 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22412 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22453 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22498 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22505 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22511 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22520 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22525 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22531 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22532 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22533 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22537 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22538 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22539 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22547 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22599 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22623 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22680 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22710 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22743 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22767 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22774 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22833 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22840 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23051 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23070 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23113 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23116 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23117 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23119 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23123 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23129 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23244 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23293 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23313 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23448 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23461 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23518 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23639 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23804 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23847 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24048 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24069 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24071 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24082 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24101 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24132 | 1 | — | 0310-3d-plot-3.js |
| pp | 24134 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24137 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24144 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24154 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24161 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24199 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24239 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24247 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24254 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24284 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24286 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24293 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24310 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24324 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24399 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24514 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24584 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24613 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24666 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24691 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24750 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24762 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25014 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25018 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25805 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25818 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25839 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25870 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26090 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26091 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26093 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26102 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26103 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26107 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26115 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26116 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26122 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26133 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26134 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26147 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26180 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26194 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26214 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26237 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26261 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26281 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26298 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26303 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26309 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26323 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26324 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26349 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26375 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26389 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26413 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26426 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26453 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26997 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27003 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27007 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27008 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27009 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27015 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27034 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27092 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27096 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27102 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27110 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27123 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27328 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27385 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27388 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27391 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27392 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27393 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27419 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27426 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27438 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27447 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27467 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27490 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27496 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27500 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27519 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27557 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27601 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27635 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27637 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27638 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27644 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27646 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27658 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27671 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27683 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27694 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27713 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27726 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27748 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27755 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27767 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27772 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27817 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27845 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27860 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27908 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28156 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28181 | 14 | — | 0380-user-definitions.js |
| noteNames | 28196 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28215 | 8 | — | 0380-user-definitions.js |
| noArgument | 28224 | 1 | — | 0380-user-definitions.js |
| savedForm | 28226 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28231 | 30 | — | 0380-user-definitions.js |
| renameDef | 28265 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28276 | 5 | — | 0380-user-definitions.js |
| defsNow | 28326 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28332 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28348 | 1 | — | 0380-user-definitions.js |
| openDefs | 28349 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28504 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28512 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28531 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28559 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28570 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28571 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28583 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28590 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28599 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28603 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28649 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28657 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28678 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28690 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28703 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28716 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28717 | 28 | — | 0400-history-search-selection.js |
| selKey | 28750 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28751 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28775 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28800 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28808 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28837 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28844 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28858 | 15 | — | 0400-history-search-selection.js |
| selMore | 28873 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28946 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28951 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28963 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28964 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28980 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28989 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29026 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29040 | 7 | — | 0410-memory-keys.js |
| showMemory | 29047 | 12 | — | 0410-memory-keys.js |
| memOp | 29065 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29085 | 1 | — | 0410-memory-keys.js |
| memRecall | 29094 | 3 | — | 0410-memory-keys.js |
| memAdd | 29099 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29171 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29189 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29204 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29221 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29226 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29243 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29253 | 5 | — | 0420-what-is-new.js |
| CARDS | 29260 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29269 | 5 | — | 0420-what-is-new.js |
| closeNews | 29276 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29277 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29321 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29344 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29345 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29348 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29359 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29361 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29389 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29395 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29403 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29408 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29417 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29467 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29469 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29485 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29495 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29505 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29513 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29515 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29536 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29558 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29576 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29585 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29602 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29605 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29611 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29620 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29630 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29641 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29666 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29670 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29677 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29698 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29699 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29713 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29719 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29725 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29740 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29844 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29851 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29879 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29885 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29894 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29901 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29908 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29914 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29919 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29924 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29925 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29926 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29935 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29940 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29951 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29958 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29982 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29985 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29999 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30000 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30009 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30040 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30050 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30055 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30058 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30061 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30065 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30076 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30095 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30320 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30337 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30339 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30347 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30351 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30358 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30367 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30374 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30381 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30404 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30405 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30409 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30421 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30435 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30497 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30530 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30617 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30634 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30639 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30645 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30683 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30685 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30687 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30690 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30697 | 1 | — | 0440-everyday-calculations.js |
| grown | 30700 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30702 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30782 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30784 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30824 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30831 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30833 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30834 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30836 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30836 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30838 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30840 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30843 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30847 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30847 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30849 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30850 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30851 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30853 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30855 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30868 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30872 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30873 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30877 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30936 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 30948 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30958 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31056 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31130 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31181 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31258 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31302 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31312 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31374 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31381 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31383 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31403 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31404 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31405 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31407 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31410 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31411 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31457 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31472 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31476 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31482 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31488 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31535 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31551 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31553 | 5 | — | 0460-statistics-1.js |
| statNum | 31559 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31574 | 5 | — | 0460-statistics-1.js |
| statVal | 31583 | 4 | — | 0460-statistics-1.js |
| statPlain | 31595 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31606 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31618 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31630 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31643 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31650 | 4 | — | 0460-statistics-1.js |
| statMedian | 31660 | 1 | — | 0460-statistics-1.js |
| statSum | 31664 | 5 | — | 0460-statistics-1.js |
| statDevs | 31671 | 4 | — | 0460-statistics-1.js |
| statOne | 31676 | 17 | — | 0460-statistics-1.js |
| allSame | 31696 | 1 | — | 0460-statistics-1.js |
| statLine | 31699 | 17 | — | 0460-statistics-1.js |
| statR2 | 31719 | 9 | — | 0460-statistics-1.js |
| statModels | 31729 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31854 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31868 | 1 | — | 0460-statistics-1.js |
| notePut | 31869 | 1 | — | 0460-statistics-1.js |
| noteSum | 31870 | 1 | — | 0460-statistics-1.js |
| cellPut | 31873 | 1 | — | 0460-statistics-1.js |
| cellSum | 31874 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31875 | 21 | — | 0460-statistics-1.js |
| slipKey | 31924 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31926 | 155 | — | 0460-statistics-1.js |
| importDecode | 32098 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32116 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32137 | 7 | — | 0460-statistics-1.js |
| importParse | 32145 | 33 | — | 0460-statistics-1.js |
| importFailText | 32178 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32192 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32207 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32283 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32307 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32313 | 2 | — | 0460-statistics-1.js |
| noteWord | 32317 | 1 | — | 0460-statistics-1.js |
| noteUses | 32319 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32333 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33046 | 9 | — | 0470-statistics-2.js |
| DISTS | 33056 | 7 | — | 0470-statistics-2.js |
| distCheck | 33065 | 7 | — | 0470-statistics-2.js |
| distPdf | 33073 | 14 | — | 0470-statistics-2.js |
| distMoments | 33108 | 7 | — | 0470-statistics-2.js |
| distRange | 33115 | 8 | — | 0470-statistics-2.js |
| distExpr | 33129 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33144 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33164 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33207 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33235 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33251 | 8 | — | 0470-statistics-2.js |
| tickNum | 33259 | 1 | — | 0470-statistics-2.js |
| binStep | 33263 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33274 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33276 | 1 | — | 0470-statistics-2.js |
| statsNow | 33282 | 1 | — | 0470-statistics-2.js |
| statsWith | 33289 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33301 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33324 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33338 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34094 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34100 | 5 | — | 0470-statistics-2.js |
| unitKind | 34118 | 1 | — | 0470-statistics-2.js |
| convUnits | 34121 | 1 | — | 0470-statistics-2.js |
| unitShort | 34123 | 1 | — | 0470-statistics-2.js |
| unitName | 34125 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34127 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34128 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34130 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34132 | 4 | — | 0470-statistics-2.js |
| plainText | 34142 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34144 | 6 | — | 0470-statistics-2.js |
| currencySign | 34151 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34158 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34164 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34166 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34169 | 1 | — | 0470-statistics-2.js |
| unitParts | 34171 | 13 | — | 0470-statistics-2.js |
| unitWords | 34185 | 1 | — | 0470-statistics-2.js |
| unitFind | 34187 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34209 | 33 | — | 0470-statistics-2.js |
| openConverter | 34244 | 5 | — | 0470-statistics-2.js |
| convertPane | 34256 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34263 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34727 | 7 | — | 0480-tools-1.js |
| toolTexts | 34739 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34752 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34761 | 4 | — | 0480-tools-1.js |
| toolMoment | 34770 | 1 | — | 0480-tools-1.js |
| toolCopy | 34771 | 1 | — | 0480-tools-1.js |
| toolKeep | 34772 | 1 | — | 0480-tools-1.js |
| toolMemo | 34774 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34775 | 1 | — | 0480-tools-1.js |
| itApi | 34776 | 8 | — | 0480-tools-1.js |
| loadCAD | 34785 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34791 | 4 | — | 0480-tools-1.js |
| cadApi | 34795 | 12 | — | 0480-tools-1.js |
| openCAD | 34807 | 4 | — | 0480-tools-1.js |
| pickCad | 34813 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34838 | 8 | — | 0480-tools-1.js |
| cadArrived | 34846 | 26 | — | 0480-tools-1.js |
| loadAR | 34873 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34876 | 4 | — | 0480-tools-1.js |
| arApi | 34882 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34889 | 3 | — | 0480-tools-1.js |
| loadTech | 34895 | 4 | — | 0480-tools-1.js |
| jsonOf | 34899 | 1 | — | 0480-tools-1.js |
| techApi | 34900 | 23 | — | 0480-tools-1.js |
| openTech | 34923 | 3 | — | 0480-tools-1.js |
| openToolLine | 34927 | 1 | — | 0480-tools-1.js |
| itKindOf | 34932 | 17 | — | 0480-tools-1.js |
| itWork | 34949 | 4 | — | 0480-tools-1.js |
| itPreview | 34954 | 8 | — | 0480-tools-1.js |
| itCommit | 34963 | 13 | — | 0480-tools-1.js |
| updateItBand | 34979 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34995 | 3 | — | 0480-tools-1.js |
| useTool | 34998 | 12 | — | 0480-tools-1.js |
| toolRow | 35010 | 5 | — | 0480-tools-1.js |
| openTools | 35016 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35084 | 2 | — | 0480-tools-1.js |
| PV | 35087 | 23 | — | 0480-tools-1.js |
| PHYS | 35112 | 146 | — | 0480-tools-1.js |
| typedSig | 35260 | 8 | — | 0480-tools-1.js |
| sigRound | 35272 | 17 | — | 0480-tools-1.js |
| unitShow | 35290 | 1 | — | 0480-tools-1.js |
| supNum | 35291 | 1 | — | 0480-tools-1.js |
| unitDim | 35294 | 8 | — | 0480-tools-1.js |
| closedExpr | 35305 | 1 | — | 0480-tools-1.js |
| physValue | 35306 | 16 | — | 0480-tools-1.js |
| physParse | 35323 | 6 | — | 0480-tools-1.js |
| physAsk | 35342 | 1 | — | 0480-tools-1.js |
| physGate | 35344 | 25 | — | 0480-tools-1.js |
| physSolve | 35369 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35421 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35618 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35619 | 1 | — | 0480-tools-1.js |
| prRng | 35622 | 5 | — | 0480-tools-1.js |
| prGcd | 35627 | 1 | — | 0480-tools-1.js |
| prQ | 35628 | 1 | — | 0480-tools-1.js |
| prQtext | 35629 | 1 | — | 0480-tools-1.js |
| prPoly | 35632 | 9 | — | 0480-tools-1.js |
| prMake | 35642 | 75 | — | 0480-tools-1.js |
| prSteps | 35718 | 1 | — | 0480-tools-1.js |
| prAsk | 35719 | 6 | — | 0480-tools-1.js |
| prAnswer | 35726 | 8 | — | 0480-tools-1.js |
| prParts | 35735 | 7 | — | 0480-tools-1.js |
| prJudge | 35743 | 23 | — | 0480-tools-1.js |
| prHint | 35767 | 11 | — | 0480-tools-1.js |
| prRedo | 35778 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35779 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35780 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35784 | 2 | — | 0480-tools-1.js |
| prIsIT | 35786 | 1 | — | 0480-tools-1.js |
| prSub | 35787 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35788 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35789 | 76 | — | 0480-tools-1.js |
| prAskIT | 35865 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35891 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35903 | 18 | — | 0480-tools-1.js |
| prHintIT | 35922 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35950 | 32 | — | 0480-tools-1.js |
| itGoName | 36098 | 6 | — | 0490-tools-2.js |
| itGo | 36104 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36109 | 23 | — | 0490-tools-2.js |
| openITIndex | 36132 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36146 | 13 | — | 0490-tools-2.js |
| prPrint | 36159 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36169 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36279 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36363 | 1 | — | 0490-tools-2.js |
| cardOf | 36372 | 1 | — | 0490-tools-2.js |
| levelName | 36373 | 1 | — | 0490-tools-2.js |
| openLearn | 36374 | 31 | — | 0490-tools-2.js |
| cardGraph | 36406 | 37 | — | 0490-tools-2.js |
| cardExample | 36447 | 18 | — | 0490-tools-2.js |
| cardSection | 36465 | 1 | — | 0490-tools-2.js |
| symLearned | 36482 | 1 | — | 0490-tools-2.js |
| symDictInto | 36483 | 25 | — | 0490-tools-2.js |
| symExample | 36512 | 7 | — | 0490-tools-2.js |
| symSlider | 36520 | 28 | — | 0490-tools-2.js |
| openSymCard | 36549 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36576 | 33 | — | 0490-tools-2.js |
| openCard | 36610 | 35 | — | 0490-tools-2.js |
| autoArgs | 36646 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36647 | 27 | — | 0490-tools-2.js |
| keyWhere | 36678 | 8 | — | 0490-tools-2.js |
| howShown | 36686 | 1 | — | 0490-tools-2.js |
| howGo | 36687 | 1 | — | 0490-tools-2.js |
| howRow | 36688 | 9 | — | 0490-tools-2.js |
| cardForLine | 36698 | 24 | — | 0490-tools-2.js |
| cardKeys | 36723 | 1 | — | 0490-tools-2.js |
| cardHow | 36728 | 7 | — | 0490-tools-2.js |
| lsE | 36736 | 1 | — | 0490-tools-2.js |
| lsS | 36737 | 1 | — | 0490-tools-2.js |
| ownText | 36739 | 1 | — | 0490-tools-2.js |
| lessonFill | 36750 | 10 | — | 0490-tools-2.js |
| prHow | 36762 | 1 | — | 0490-tools-2.js |
| unitSheet | 36765 | 10 | — | 0490-tools-2.js |
| newestLine | 36778 | 1 | — | 0490-tools-2.js |
| openToolId | 36779 | 1 | — | 0490-tools-2.js |
| open3dTry | 36781 | 7 | — | 0490-tools-2.js |
| needLine | 36788 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36789 | 36 | — | 0490-tools-2.js |
| openAppCard | 36825 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36844 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36849 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36857 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36869 | 8 | — | 0500-lists.js |
| openLists | 36877 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36901 | 2 | — | 0510-result-actions.js |
| copyActs | 36903 | 1 | — | 0510-result-actions.js |
| valueSheet | 36904 | 6 | — | 0510-result-actions.js |
| resultSheet | 36918 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36931 | 7 | — | 0510-result-actions.js |
| keepResult | 36946 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36956 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37136 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37344 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37386 | 1 | — | 0520-settings.js |
| updateChips | 37387 | 12 | — | 0520-settings.js |
| fitBar | 37407 | 6 | — | 0520-settings.js |
| fitEntry | 37432 | 33 | — | 0520-settings.js |
| fieldInSight | 37467 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37477 | 10 | — | 0520-settings.js |
| precisionOther | 37488 | 6 | — | 0520-settings.js |
| cycle | 37494 | 7 | — | 0520-settings.js |
| quickNow | 37505 | 1 | — | 0520-settings.js |
| quickSheet | 37506 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37528 | 6 | — | 0520-settings.js |
| saveSettings | 37539 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37557 | 5 | — | 0530-about.js |
| shareApp | 37563 | 6 | — | 0530-about.js |
| sendFeedback | 37571 | 9 | — | 0530-about.js |
| openAbout | 37580 | 53 | — | 0530-about.js |
| loadLicenses | 37634 | 10 | — | 0530-about.js |
| openLicenses | 37644 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37673 | 1 | — | 0540-pro.js |
| proPrompt | 37679 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37716 | 5 | — | 0540-pro.js |
| openTerms | 37724 | 1 | — | 0540-pro.js |
| cautionLine | 37730 | 4 | — | 0540-pro.js |
| joinSentences | 37735 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37740 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37752 | 1 | — | 0540-pro.js |
| PRO_LINE | 37754 | 24 | — | 0540-pro.js |
| PRO_INFO | 37779 | 32 | — | 0540-pro.js |
| proFeatures | 37815 | 7 | — | 0540-pro.js |
| proIco | 37845 | 6 | — | 0540-pro.js |
| freeFeatures | 37852 | 6 | — | 0540-pro.js |
| openPro | 37858 | 7 | — | 0540-pro.js |
| proStrip | 37869 | 18 | — | 0540-pro.js |
| fillPro | 37887 | 78 | — | 0540-pro.js |
| buyPro | 37965 | 4 | — | 0540-pro.js |
| restorePro | 37969 | 5 | — | 0540-pro.js |
| proChanged | 37975 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37991 | 30 | — | 0550-export.js |
| plainNumber | 38026 | 4 | — | 0550-export.js |
| clearHistImport | 38038 | 4 | histImport | 0550-export.js |
| importHistory | 38042 | 6 | histImport | 0550-export.js |
| csvContext | 38063 | 6 | — | 0550-export.js |
| readContext | 38069 | 13 | — | 0550-export.js |
| mapSnapshot | 38082 | 1 | — | 0550-export.js |
| fitFormOk | 38087 | 1 | — | 0550-export.js |
| histArith | 38088 | 1 | — | 0550-export.js |
| histValueOk | 38089 | 1 | — | 0550-export.js |
| saysExact | 38092 | 1 | — | 0550-export.js |
| keptValueOk | 38093 | 1 | — | 0550-export.js |
| histDec | 38101 | 1 | — | 0550-export.js |
| histStale | 38112 | 1 | — | 0550-export.js |
| histOwn | 38114 | 1 | — | 0550-export.js |
| histKindCell | 38115 | 1 | — | 0550-export.js |
| histValueCell | 38123 | 1 | — | 0550-export.js |
| histSolFits | 38126 | 9 | — | 0550-export.js |
| histValueFits | 38138 | 21 | — | 0550-export.js |
| histToolFromFile | 38163 | 15 | — | 0550-export.js |
| exprForm | 38182 | 1 | — | 0550-export.js |
| histKeyExpr | 38183 | 1 | — | 0550-export.js |
| histFromComma | 38185 | 7 | — | 0550-export.js |
| histFromFile | 38196 | 6 | — | 0550-export.js |
| histExprFromFile | 38205 | 4 | — | 0550-export.js |
| histMinute | 38211 | 1 | — | 0550-export.js |
| histFileSame | 38224 | 23 | — | 0550-export.js |
| histAnswerKey | 38250 | 6 | — | 0550-export.js |
| histSameLine | 38259 | 2 | — | 0550-export.js |
| renumberRead | 38265 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38280 | 6 | — | 0550-export.js |
| parseHistoryFile | 38287 | 100 | — | 0550-export.js |
| histCsvKey | 38412 | 1 | — | 0550-export.js |
| readHistoryFile | 38421 | 85 | histPinned | 0550-export.js |
| historyFileText | 38510 | 1 | — | 0550-export.js |
| exportHistory | 38513 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38537 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38542 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38550 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38560 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38566 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38575 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38593 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38623 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38646 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38658 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38669 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38710 | 7 | — | 0570-back-pause.js |
| resetKeys | 38721 | 5 | — | 0570-back-pause.js |
| resetSheet | 38726 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38751 | 12 | — | 0570-back-pause.js |
| undoReady | 38765 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38769 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38771 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38774 | 7 | — | 0570-back-pause.js |
| resetAll | 38781 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38811 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38820 | 23 | — | 0570-back-pause.js |
| defsOf | 38843 | 1 | — | 0570-back-pause.js |
| namesGone | 38845 | 10 | — | 0570-back-pause.js |
| putBackLater | 38858 | 7 | — | 0570-back-pause.js |
| lostSheet | 38867 | 10 | — | 0570-back-pause.js |
| resetUndo | 38877 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38938 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38947 | 4 | — | 0570-back-pause.js |
| plainObj | 38951 | 1 | — | 0570-back-pause.js |
| keptInner | 38953 | 1 | — | 0570-back-pause.js |
| nameOk | 38955 | 1 | — | 0570-back-pause.js |
| textOk | 38956 | 1 | — | 0570-back-pause.js |
| defVarOk | 38957 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38958 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38961 | 2 | — | 0570-back-pause.js |
| backupValue | 38964 | 57 | — | 0570-back-pause.js |
| backupCheck | 39024 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39073 | 4 | — | 0570-back-pause.js |
| utf8Size | 39098 | 10 | — | 0570-back-pause.js |
| megabytes | 39108 | 1 | — | 0570-back-pause.js |
| groupedInt | 39109 | 1 | — | 0570-back-pause.js |
| backupOver | 39111 | 35 | — | 0570-back-pause.js |
| backupData | 39147 | 24 | — | 0570-back-pause.js |
| backupExport | 39171 | 31 | — | 0570-back-pause.js |
| backupSaved | 39203 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39217 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39235 | 13 | — | 0570-back-pause.js |
| backupArrived | 39249 | 7 | — | 0570-back-pause.js |
| backupSheet | 39257 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39287 | 1 | — | 0570-back-pause.js |
| defineEach | 39289 | 13 | — | 0570-back-pause.js |
| backupApply | 39302 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39353 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39354 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39387 | 3 | — | 0580-boot.js |
| activeSkin | 39390 | 1 | — | 0580-boot.js |
| skinFace | 39392 | 6 | — | 0580-boot.js |
| openSettingAt | 39399 | 8 | — | 0580-boot.js |
| openThemes | 39408 | 5 | — | 0580-boot.js |
| closeSkinTip | 39418 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39419 | 21 | skinTip | 0580-boot.js |
| tellBars | 39443 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39453 | 7 | — | 0580-boot.js |
| addKeyHint | 39461 | 4 | — | 0580-boot.js |
| syncKeyHints | 39465 | 6 | — | 0580-boot.js |
| fitKeyHints | 39473 | 13 | — | 0580-boot.js |
| applyTheme | 39487 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39518 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39543 | 18 | — | 0580-boot.js |
| chooseLanguage | 39564 | 5 | — | 0580-boot.js |
| langAutoLabel | 39570 | 5 | — | 0580-boot.js |
| langAutoNote | 39575 | 1 | — | 0580-boot.js |
| setLanguage | 39576 | 27 | — | 0580-boot.js |
| laterScript | 39632 | 23 | — | 0580-boot.js |
| holdTaps | 39657 | 18 | — | 0580-boot.js |
| readKatex | 39676 | 19 | — | 0580-boot.js |
| wordsMoved | 39699 | 7 | — | 0580-boot.js |
| afterStart | 39706 | 1 | — | 0580-boot.js |
| boot | 39707 | 37 | — | 0580-boot.js |
| startEngine | 39746 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39748 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39795 | 7 | — | 0580-boot.js |
