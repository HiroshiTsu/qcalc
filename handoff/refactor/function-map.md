# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,808、ページの関数の一番上の関数 1,830、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24998 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33318 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32313 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26433 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5925 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34243 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24742 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27888 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30075 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15040 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37116 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18450 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27103 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23827 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9885 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21133 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35401 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22820 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21905 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18673 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12421 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23619 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31906 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28329 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19237 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35092 | 146 | tools | 0480-tools-1.js |
| revShells | 17929 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18193 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5223 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15744 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12591 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2885 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11625 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2446 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28510 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9020 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28636 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32185 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2238 | 8 | 2 | setPage, settingsChanged |
| sugData | 13781 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39332 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5847 | 4 | 2 | commit, commitWork |
| stopping | 5847 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39397 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3684 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5847 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13102 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13781 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38015 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38637 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3684 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2446 | 6 | 1 | applyDualKeys |
| rpnKeys | 2402 | 5 | 1 | buildKeypad |
| digitsSeen | 29484 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2087 | 3 | 1 | bindPinch |
| engineName | 37527 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3684 | 2 | 1 | exprChanged |
| busyTimer | 5847 | 2 | 1 | commitWork |
| flashTimer | 6218 | 2 | 1 | flashRecorded |
| iRad | 16159 | 2 | 1 | computeCurveSolid |
| engineError | 37527 | 2 | 1 | tryEngine |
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
| histTouchEnd | 2061 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2067 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2088 | 1 | — | 0080-elements-1.js |
| pinchApply | 2091 | 9 | — | 0080-elements-1.js |
| freezeLong | 2104 | 9 | — | 0080-elements-1.js |
| thawLong | 2113 | 1 | — | 0080-elements-1.js |
| bindPinch | 2114 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2224 | 1 | — | 0080-elements-1.js |
| makeKey | 2263 | 46 | — | 0080-elements-1.js |
| bindPress | 2312 | 25 | — | 0080-elements-1.js |
| openVarPop | 2340 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2352 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2358 | 1 | — | 0080-elements-1.js |
| symPage | 2362 | 23 | — | 0080-elements-1.js |
| symFields | 2386 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2403 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2448 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2471 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2472 | 12 | — | 0080-elements-1.js |
| setPage | 2484 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2497 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2510 | 9 | — | 0080-elements-1.js |
| progOn | 2530 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2531 | 4 | — | 0080-elements-1.js |
| progType | 2536 | 7 | — | 0080-elements-1.js |
| progInt | 2544 | 5 | — | 0080-elements-1.js |
| progParts | 2549 | 11 | — | 0080-elements-1.js |
| progBand | 2561 | 10 | progEl | 0080-elements-1.js |
| progSave | 2571 | 1 | — | 0080-elements-1.js |
| rpnClean | 2587 | 10 | — | 0080-elements-1.js |
| rpnItem | 2598 | 8 | — | 0080-elements-1.js |
| rpnLine | 2607 | 1 | — | 0080-elements-1.js |
| rpnFill | 2609 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2616 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2623 | 1 | — | 0080-elements-1.js |
| rpnSave | 2625 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2626 | 1 | — | 0080-elements-1.js |
| rpnKey | 2630 | 7 | — | 0080-elements-1.js |
| rpnArg | 2640 | 14 | — | 0080-elements-1.js |
| rpnWork | 2657 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2667 | 1 | — | 0080-elements-1.js |
| rpnTake | 2668 | 16 | — | 0080-elements-1.js |
| rpnOp | 2684 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2709 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2720 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2731 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2737 | 7 | — | 0080-elements-1.js |
| rpnShown | 2748 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2761 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2790 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2793 | 6 | — | 0080-elements-1.js |
| progRefresh | 2800 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2805 | 37 | — | 0080-elements-1.js |
| stepArrow | 2845 | 1 | — | 0080-elements-1.js |
| setExpr | 2877 | 5 | — | 0080-elements-1.js |
| nfOpts | 2886 | 1 | — | 0080-elements-1.js |
| tgt | 2890 | 1 | — | 0080-elements-1.js |
| boxed | 2890 | 1 | — | 0080-elements-1.js |
| targetChanged | 2893 | 1 | — | 0080-elements-1.js |
| boxSelected | 2895 | 1 | — | 0080-elements-1.js |
| stepOver | 2897 | 1 | — | 0080-elements-1.js |
| insert | 2898 | 38 | — | 0080-elements-1.js |
| naturalKey | 2941 | 17 | — | 0080-elements-1.js |
| naturalMove | 2960 | 11 | — | 0080-elements-1.js |
| mlOn | 2979 | 1 | — | 0080-elements-1.js |
| mlSetup | 2989 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3020 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3022 | 1 | — | 0080-elements-1.js |
| mlFromField | 3026 | 22 | — | 0080-elements-1.js |
| mlPlain | 3048 | 5 | — | 0080-elements-1.js |
| mlChanged | 3055 | 9 | — | 0080-elements-1.js |
| mlText | 3064 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3065 | 2 | — | 0080-elements-1.js |
| mlWords | 3068 | 5 | — | 0080-elements-1.js |
| mlInsert | 3074 | 15 | — | 0080-elements-1.js |
| mlAction | 3090 | 8 | — | 0080-elements-1.js |
| action | 3098 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3186 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3301 | 14 | — | 0080-elements-1.js |
| autosize | 3315 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3337 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3344 | 15 | — | 0080-elements-1.js |
| revealX | 3359 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3382 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3417 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3418 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3454 | 1 | — | 0086-key-modes.js |
| kmParen | 3456 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3462 | 5 | — | 0086-key-modes.js |
| kmBuild | 3467 | 12 | — | 0086-key-modes.js |
| firstModes | 3488 | 5 | — | 0086-key-modes.js |
| kmTitle | 3501 | 1 | — | 0086-key-modes.js |
| kmChoose | 3502 | 5 | — | 0086-key-modes.js |
| kmSet | 3507 | 5 | — | 0086-key-modes.js |
| kmSync | 3513 | 23 | — | 0086-key-modes.js |
| kmLeave | 3537 | 1 | — | 0086-key-modes.js |
| focusExpr | 3538 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3552 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3572 | 9 | — | 0090-elements-2.js |
| givenRead | 3588 | 61 | — | 0090-elements-2.js |
| stopped | 3650 | 1 | — | 0090-elements-2.js |
| partOnly | 3652 | 14 | — | 0090-elements-2.js |
| leftOver | 3667 | 4 | — | 0090-elements-2.js |
| normalizeField | 3674 | 7 | — | 0090-elements-2.js |
| draftNow | 3686 | 1 | — | 0090-elements-2.js |
| syncTyping | 3727 | 1 | — | 0090-elements-2.js |
| widthsNow | 3732 | 1 | — | 0090-elements-2.js |
| exprChanged | 3735 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3759 | 1 | — | 0090-elements-2.js |
| asRead | 3760 | 1 | — | 0090-elements-2.js |
| treeProblem | 3768 | 30 | — | 0090-elements-2.js |
| isOpen | 3799 | 1 | — | 0090-elements-2.js |
| updateMathView | 3803 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3836 | 9 | — | 0090-elements-2.js |
| mathMarks | 3848 | 9 | — | 0090-elements-2.js |
| naturalSource | 3863 | 8 | — | 0090-elements-2.js |
| revealAt | 3871 | 10 | — | 0090-elements-2.js |
| revealIn | 3882 | 5 | — | 0090-elements-2.js |
| inputNotes | 3933 | 72 | — | 0090-elements-2.js |
| withNotes | 4007 | 10 | — | 0090-elements-2.js |
| previewFor | 4019 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4044 | 9 | — | 0090-elements-2.js |
| previewRefs | 4056 | 9 | — | 0090-elements-2.js |
| stopPreview | 4067 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4068 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4107 | 17 | — | 0090-elements-2.js |
| resultOf | 4126 | 1 | — | 0090-elements-2.js |
| shownText | 4127 | 6 | — | 0090-elements-2.js |
| displayResult | 4133 | 7 | — | 0090-elements-2.js |
| typedAgain | 4144 | 5 | — | 0090-elements-2.js |
| copyResultText | 4149 | 5 | — | 0090-elements-2.js |
| latexOf | 4157 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4191 | 20 | — | 0090-elements-2.js |
| ungroupText | 4213 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4219 | 4 | — | 0090-elements-2.js |
| resultText | 4223 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4234 | 40 | — | 0090-elements-2.js |
| supText | 4287 | 1 | — | 0090-elements-2.js |
| topApprox | 4289 | 13 | — | 0090-elements-2.js |
| answerWords | 4305 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4313 | 1 | — | 0090-elements-2.js |
| solved | 4314 | 1 | — | 0090-elements-2.js |
| resultLines | 4323 | 7 | — | 0090-elements-2.js |
| hasUnits | 4331 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4339 | 7 | — | 0090-elements-2.js |
| numberNodes | 4349 | 41 | — | 0090-elements-2.js |
| plainInto | 4391 | 14 | — | 0090-elements-2.js |
| groupText | 4411 | 14 | — | 0090-elements-2.js |
| mathWords | 4429 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4493 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4524 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4561 | 13 | — | 0090-elements-2.js |
| showResult | 4575 | 9 | — | 0090-elements-2.js |
| nearFit | 4584 | 12 | — | 0090-elements-2.js |
| showOnly | 4596 | 20 | — | 0090-elements-2.js |
| showReply | 4616 | 1 | — | 0090-elements-2.js |
| fitLines | 4619 | 37 | — | 0090-elements-2.js |
| isMathWord | 4659 | 1 | — | 0090-elements-2.js |
| mathResult | 4662 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4877 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4878 | 6 | — | 0090-elements-2.js |
| argName | 4964 | 8 | — | 0090-elements-2.js |
| argNames | 4972 | 1 | — | 0090-elements-2.js |
| kindText | 4973 | 7 | — | 0090-elements-2.js |
| lineMessage | 4983 | 1 | — | 0090-elements-2.js |
| localMessage | 4984 | 1 | — | 0090-elements-2.js |
| engineMessage | 4985 | 16 | — | 0090-elements-2.js |
| sayable | 5009 | 1 | — | 0090-elements-2.js |
| POLE | 5010 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5011 | 1 | — | 0090-elements-2.js |
| typedCall | 5013 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5017 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5028 | 1 | — | 0100-giac-1.js |
| casKind | 5032 | 4 | — | 0100-giac-1.js |
| lateReply | 5036 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5038 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5051 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5052 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5062 | 7 | — | 0100-giac-1.js |
| casHint | 5070 | 13 | — | 0100-giac-1.js |
| casLoad | 5086 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5090 | 9 | — | 0100-giac-1.js |
| casFailText | 5101 | 1 | — | 0100-giac-1.js |
| casPlain | 5108 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5109 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5114 | 6 | — | 0100-giac-1.js |
| casChecks | 5123 | 1 | — | 0100-giac-1.js |
| casSame | 5124 | 1 | — | 0100-giac-1.js |
| casClose | 5124 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5125 | 1 | — | 0100-giac-1.js |
| casCheck | 5125 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5132 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5162 | 21 | — | 0100-giac-1.js |
| casAngled | 5188 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5194 | 16 | — | 0100-giac-1.js |
| casSigned | 5213 | 9 | — | 0100-giac-1.js |
| casTry | 5223 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5371 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5394 | 65 | — | 0100-giac-1.js |
| whyNone | 5460 | 6 | — | 0100-giac-1.js |
| topArgs | 5467 | 10 | — | 0100-giac-1.js |
| orderNote | 5479 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5482 | 1 | — | 0100-giac-1.js |
| engineForm | 5483 | 1 | — | 0100-giac-1.js |
| exactAgain | 5494 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5505 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5543 | 15 | — | 0100-giac-1.js |
| quantityName | 5558 | 1 | — | 0100-giac-1.js |
| dimText | 5560 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5572 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5582 | 11 | — | 0100-giac-1.js |
| targetOf | 5594 | 19 | — | 0100-giac-1.js |
| dimSum | 5614 | 1 | — | 0100-giac-1.js |
| powersOf | 5615 | 1 | — | 0100-giac-1.js |
| sourceOf | 5617 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5636 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5637 | 1 | — | 0100-giac-1.js |
| otherKind | 5638 | 1 | — | 0100-giac-1.js |
| nearKind | 5641 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5699 | 25 | — | 0100-giac-1.js |
| showPreview | 5732 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5742 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5743 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5744 | 39 | — | 0100-giac-1.js |
| inchHint | 5786 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5800 | 1 | — | 0100-giac-1.js |
| symbolNote | 5803 | 21 | — | 0100-giac-1.js |
| inNote | 5825 | 4 | — | 0100-giac-1.js |
| inchNote | 5829 | 10 | — | 0100-giac-1.js |
| cutMessage | 5840 | 6 | — | 0100-giac-1.js |
| STARTING | 5847 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5862 | 1 | — | 0100-giac-1.js |
| fieldStep | 5863 | 1 | — | 0100-giac-1.js |
| later | 5864 | 1 | — | 0100-giac-1.js |
| waits | 5865 | 1 | — | 0100-giac-1.js |
| commit | 5886 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5905 | 5 | — | 0100-giac-1.js |
| unanswered | 5912 | 7 | — | 0100-giac-1.js |
| exactCame | 5922 | 3 | — | 0100-giac-1.js |
| commitWork | 5925 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6210 | 1 | — | 0100-giac-1.js |
| keptStale | 6211 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6215 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6219 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6230 | 11 | — | 0100-giac-1.js |
| keepLine | 6241 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6282 | 20 | — | 0100-giac-1.js |
| releaseKept | 6304 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6337 | 1 | — | 0100-giac-1.js |
| keptCut | 6344 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6395 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6420 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6453 | 16 | — | 0100-giac-1.js |
| definitionKept | 6471 | 23 | — | 0100-giac-1.js |
| definitionMade | 6494 | 11 | — | 0100-giac-1.js |
| setInput | 6505 | 13 | — | 0100-giac-1.js |
| hasAns | 6524 | 1 | — | 0110-giac-2.js |
| ansResolved | 6525 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6546 | 7 | — | 0110-giac-2.js |
| announce | 6578 | 7 | — | 0110-giac-2.js |
| formBoxes | 6611 | 1 | — | 0110-giac-2.js |
| cfRow | 6613 | 1 | — | 0110-giac-2.js |
| cfCol | 6614 | 1 | — | 0110-giac-2.js |
| cfOp | 6615 | 1 | — | 0110-giac-2.js |
| cfBig | 6616 | 1 | — | 0110-giac-2.js |
| cfT | 6617 | 1 | — | 0110-giac-2.js |
| cfLbl | 6618 | 1 | — | 0110-giac-2.js |
| textWidth | 6718 | 1 | — | 0110-giac-2.js |
| cfTeX | 6720 | 1 | — | 0110-giac-2.js |
| renderTeX | 6721 | 4 | — | 0110-giac-2.js |
| scanBox | 6729 | 11 | — | 0110-giac-2.js |
| boxText | 6741 | 5 | — | 0110-giac-2.js |
| asUnknown | 6749 | 5 | — | 0110-giac-2.js |
| formUnknown | 6757 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6759 | 9 | — | 0110-giac-2.js |
| formVar | 6769 | 5 | — | 0110-giac-2.js |
| formValue | 6774 | 10 | — | 0110-giac-2.js |
| eqNames | 6785 | 4 | — | 0110-giac-2.js |
| countEq | 6789 | 1 | — | 0110-giac-2.js |
| formProblems | 6791 | 36 | — | 0110-giac-2.js |
| formMissing | 6828 | 9 | — | 0110-giac-2.js |
| openForm | 6838 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6961 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7023 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7047 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7097 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7101 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7136 | 7 | — | 0110-giac-2.js |
| showCellPos | 7143 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7148 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7177 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7187 | 1 | — | 0110-giac-2.js |
| buildEquations | 7188 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7222 | 2 | — | 0110-giac-2.js |
| removeEquation | 7224 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7235 | 6 | — | 0110-giac-2.js |
| eqSide | 7242 | 5 | — | 0110-giac-2.js |
| solveExpr | 7247 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7261 | 4 | — | 0110-giac-2.js |
| closeForm | 7265 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7277 | 4 | — | 0110-giac-2.js |
| focusBox | 7284 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7293 | 11 | — | 0110-giac-2.js |
| formEnter | 7307 | 17 | — | 0110-giac-2.js |
| formChanged | 7324 | 68 | — | 0110-giac-2.js |
| revealResult | 7396 | 14 | — | 0110-giac-2.js |
| formInsert | 7411 | 16 | — | 0110-giac-2.js |
| formCalculate | 7427 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7460 | 8 | — | 0110-giac-2.js |
| formRestore | 7468 | 8 | — | 0110-giac-2.js |
| formRemember | 7477 | 19 | — | 0110-giac-2.js |
| keepDraft | 7499 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7504 | 5 | — | 0110-giac-2.js |
| formStep | 7510 | 14 | — | 0110-giac-2.js |
| formClear | 7524 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7535 | 23 | — | 0110-giac-2.js |
| matrixCells | 7559 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7569 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7582 | 8 | — | 0110-giac-2.js |
| tableIn | 7599 | 18 | — | 0110-giac-2.js |
| splitRow | 7617 | 1 | — | 0110-giac-2.js |
| pasteValue | 7633 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7641 | 10 | — | 0110-giac-2.js |
| pastedValues | 7652 | 7 | — | 0110-giac-2.js |
| pastedCells | 7660 | 8 | — | 0110-giac-2.js |
| pasteText | 7670 | 6 | — | 0110-giac-2.js |
| clipApi | 7679 | 1 | — | 0110-giac-2.js |
| clipShow | 7682 | 4 | — | 0110-giac-2.js |
| clipLook | 7686 | 8 | — | 0110-giac-2.js |
| clipPaste | 7694 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7707 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7776 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7785 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7814 | 27 | — | 0110-giac-2.js |
| parseBlock | 7842 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7856 | 21 | — | 0110-giac-2.js |
| formPaste | 7877 | 28 | — | 0110-giac-2.js |
| splitTop | 7907 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7918 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7961 | 9 | — | 0110-giac-2.js |
| hasX | 7976 | 1 | — | 0110-giac-2.js |
| r6 | 7977 | 1 | — | 0110-giac-2.js |
| eqVars | 7978 | 4 | — | 0110-giac-2.js |
| formGraphable | 7982 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8002 | 12 | — | 0110-giac-2.js |
| around | 8014 | 1 | — | 0110-giac-2.js |
| pairText | 8016 | 1 | — | 0110-giac-2.js |
| formGraph | 8017 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8101 | 11 | — | 0120-giac-3.js |
| plotSystem | 8113 | 15 | — | 0120-giac-3.js |
| matrixRows | 8139 | 15 | — | 0120-giac-3.js |
| graphRoute | 8154 | 39 | — | 0120-giac-3.js |
| graphOf | 8193 | 23 | — | 0120-giac-3.js |
| graphLabel | 8217 | 2 | — | 0120-giac-3.js |
| plottable | 8224 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8233 | 1 | — | 0120-giac-3.js |
| beforeClose | 8235 | 4 | — | 0120-giac-3.js |
| selectBox | 8241 | 17 | — | 0120-giac-3.js |
| firstPart | 8260 | 1 | — | 0120-giac-3.js |
| referenceParts | 8274 | 1 | — | 0120-giac-3.js |
| referenceText | 8275 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8276 | 1 | — | 0120-giac-3.js |
| lineRefs | 8278 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8279 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8306 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8328 | 1 | — | 0120-giac-3.js |
| asValue | 8331 | 1 | — | 0120-giac-3.js |
| refsPut | 8333 | 23 | — | 0120-giac-3.js |
| putAns | 8362 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8373 | 1 | — | 0120-giac-3.js |
| isOwnName | 8384 | 1 | — | 0120-giac-3.js |
| ansApart | 8385 | 1 | — | 0120-giac-3.js |
| ansFixed | 8386 | 12 | — | 0120-giac-3.js |
| ansNot | 8398 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8412 | 1 | — | 0120-giac-3.js |
| hasConstant | 8445 | 4 | — | 0120-giac-3.js |
| rowValue | 8450 | 9 | — | 0120-giac-3.js |
| wrapValue | 8464 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8467 | 7 | — | 0120-giac-3.js |
| roundHowText | 8475 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8481 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8487 | 1 | — | 0120-giac-3.js |
| sureZeros | 8492 | 6 | — | 0120-giac-3.js |
| endsOf | 8499 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8503 | 1 | — | 0120-giac-3.js |
| farFrom | 8505 | 8 | — | 0120-giac-3.js |
| halfUlp | 8514 | 1 | — | 0120-giac-3.js |
| keptValue | 8522 | 11 | — | 0120-giac-3.js |
| applyUnc | 8535 | 1 | — | 0120-giac-3.js |
| settlePM | 8540 | 1 | — | 0120-giac-3.js |
| settleUnc | 8545 | 24 | — | 0120-giac-3.js |
| pmRight | 8586 | 1 | — | 0120-giac-3.js |
| lossKind | 8587 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8602 | 1 | — | 0120-giac-3.js |
| lossFound | 8606 | 18 | — | 0120-giac-3.js |
| settleLoss | 8626 | 35 | — | 0120-giac-3.js |
| lossPreview | 8663 | 6 | — | 0120-giac-3.js |
| decParts | 8671 | 1 | — | 0120-giac-3.js |
| sigDigits | 8673 | 1 | — | 0120-giac-3.js |
| roundSig | 8675 | 1 | — | 0120-giac-3.js |
| decAgree | 8677 | 1 | — | 0120-giac-3.js |
| curPrecision | 8679 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8683 | 1 | — | 0120-giac-3.js |
| ansBack | 8699 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8716 | 1 | — | 0120-giac-3.js |
| bigGet | 8722 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8725 | 1 | — | 0120-giac-3.js |
| bigTried | 8726 | 1 | — | 0120-giac-3.js |
| hpGet | 8727 | 1 | — | 0120-giac-3.js |
| selUnc | 8731 | 5 | — | 0120-giac-3.js |
| lineUsable | 8737 | 1 | — | 0120-giac-3.js |
| refApprox | 8739 | 7 | — | 0120-giac-3.js |
| refineRefs | 8750 | 36 | — | 0120-giac-3.js |
| askExact | 8796 | 8 | — | 0120-giac-3.js |
| askValue | 8804 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8820 | 23 | — | 0120-giac-3.js |
| knowSure | 8845 | 26 | — | 0120-giac-3.js |
| sureRefs | 8872 | 6 | — | 0120-giac-3.js |
| lineAgain | 8883 | 1 | — | 0120-giac-3.js |
| ungrouped | 8884 | 1 | — | 0120-giac-3.js |
| bigExact | 8885 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8926 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8938 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8944 | 4 | — | 0120-giac-3.js |
| insertResult | 8949 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8987 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8996 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8998 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9004 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9005 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9013 | 1 | — | 0120-giac-3.js |
| renderHistory | 9021 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9060 | 6 | — | 0120-giac-3.js |
| drawOlder | 9066 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9083 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9087 | 12 | — | 0120-giac-3.js |
| historyItem | 9100 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9164 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9190 | 16 | — | 0120-giac-3.js |
| oneItems | 9213 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9214 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9215 | 11 | — | 0120-giac-3.js |
| oneLines | 9226 | 14 | — | 0120-giac-3.js |
| edgeFade | 9242 | 6 | — | 0120-giac-3.js |
| fadeSel | 9252 | 1 | — | 0120-giac-3.js |
| fadesIn | 9253 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9266 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9279 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9313 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9335 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9336 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9344 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9379 | 1 | — | 0120-giac-3.js |
| historyMenu | 9380 | 93 | — | 0120-giac-3.js |
| functionOfX | 9475 | 8 | — | 0120-giac-3.js |
| outerParens | 9484 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9499 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9558 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9568 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9580 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9595 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9600 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9613 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9615 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9628 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9631 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9652 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9658 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9659 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9666 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9696 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9697 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9701 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9719 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9837 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9885 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10074 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10136 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10171 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10192 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11306 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11320 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11323 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11329 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11330 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11352 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11364 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11374 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11436 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11476 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11609 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11646 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11653 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11654 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11666 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11667 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11668 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11669 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11675 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11704 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11716 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11723 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11739 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11793 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11835 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11844 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11853 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11862 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11872 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11888 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11896 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11902 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11918 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11922 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11934 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11935 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11937 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11940 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11946 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 11962 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11963 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11965 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11972 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11993 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12004 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12015 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12038 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12048 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12058 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12065 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12073 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12074 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12123 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12127 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12139 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12193 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12205 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12223 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12224 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12225 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12225 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12225 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12229 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12240 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12241 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12247 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12264 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12271 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12282 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12290 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12318 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12320 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12334 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12349 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12382 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12396 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12403 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12404 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12416 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12421 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12583 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12593 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12611 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12620 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12641 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12647 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12668 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12674 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12684 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12699 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12732 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12737 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12776 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12804 | 4 | — | 0150-a-line-of-the.js |
| layers | 12808 | 17 | — | 0150-a-line-of-the.js |
| panel | 12827 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12872 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12947 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12978 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12995 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13046 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13076 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13103 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13108 | 14 | — | 0160-examples.js |
| runStarter | 13122 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13132 | 1 | — | 0160-examples.js |
| useExample | 13274 | 4 | — | 0160-examples.js |
| openExamples | 13278 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13314 | 8 | — | 0170-catalogs.js |
| readCatalog | 13329 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13395 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13403 | 7 | — | 0170-catalogs.js |
| catName | 13451 | 1 | — | 0170-catalogs.js |
| openCatalog | 13621 | 67 | — | 0170-catalogs.js |
| localName | 13693 | 8 | — | 0170-catalogs.js |
| catalogRow | 13701 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13741 | 6 | — | 0170-catalogs.js |
| argSep | 13749 | 1 | — | 0170-catalogs.js |
| syntaxText | 13750 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13761 | 4 | — | 0170-catalogs.js |
| useItem | 13765 | 5 | — | 0170-catalogs.js |
| unitText | 13808 | 5 | — | 0170-catalogs.js |
| loadSugData | 13813 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13820 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13848 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13864 | 15 | — | 0170-catalogs.js |
| unitsIn | 13881 | 14 | — | 0170-catalogs.js |
| unitNote | 13895 | 1 | — | 0170-catalogs.js |
| conversionChips | 13935 | 13 | — | 0170-catalogs.js |
| nameChips | 13950 | 40 | — | 0170-catalogs.js |
| unitCategory | 13991 | 4 | — | 0170-catalogs.js |
| showSuggest | 13995 | 11 | — | 0170-catalogs.js |
| applySuggest | 14007 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14033 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14075 | 62 | — | 0170-catalogs.js |
| argContext | 14143 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14161 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14198 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14230 | 1 | — | 0180-plot.js |
| topParts | 14232 | 12 | — | 0180-plot.js |
| topEquals | 14245 | 9 | — | 0180-plot.js |
| polarText | 14255 | 1 | — | 0180-plot.js |
| lineItems | 14257 | 28 | — | 0180-plot.js |
| equal2dKey | 14289 | 1 | — | 0180-plot.js |
| equal2dFor | 14290 | 9 | — | 0180-plot.js |
| plotItems | 14299 | 7 | — | 0180-plot.js |
| itemDefines | 14309 | 1 | — | 0180-plot.js |
| boxKind | 14324 | 1 | — | 0180-plot.js |
| tRange | 14326 | 1 | — | 0180-plot.js |
| sampleCurve | 14328 | 28 | — | 0180-plot.js |
| marchCells | 14358 | 48 | — | 0180-plot.js |
| gridAxis | 14406 | 1 | — | 0180-plot.js |
| computeImplicit | 14408 | 50 | — | 0180-plot.js |
| implicitWindow | 14459 | 8 | — | 0180-plot.js |
| shownExpr | 14470 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14482 | 1 | — | 0190-sliders.js |
| fkLetters | 14485 | 4 | — | 0190-sliders.js |
| sliderLetters | 14489 | 10 | — | 0190-sliders.js |
| withSliders | 14500 | 4 | — | 0190-sliders.js |
| sliderOf | 14507 | 9 | — | 0190-sliders.js |
| sliderSet | 14516 | 5 | — | 0190-sliders.js |
| sliderValues | 14521 | 5 | — | 0190-sliders.js |
| sliderShown | 14526 | 1 | — | 0190-sliders.js |
| sliderBox | 14529 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14657 | 22 | — | 0190-sliders.js |
| sliderGif | 14681 | 39 | — | 0190-sliders.js |
| frameWithBand | 14721 | 12 | — | 0190-sliders.js |
| closedCurve | 14735 | 6 | — | 0190-sliders.js |
| selfCrossings | 14747 | 35 | — | 0190-sliders.js |
| crossesItself | 14782 | 40 | — | 0190-sliders.js |
| polarCover | 14831 | 42 | — | 0190-sliders.js |
| overlapShare | 14873 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14913 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14944 | 1 | — | 0190-sliders.js |
| curveValue | 14945 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14966 | 23 | — | 0190-sliders.js |
| computeCurves | 14989 | 12 | — | 0190-sliders.js |
| curvesBox | 15002 | 8 | — | 0190-sliders.js |
| drawCurves | 15010 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15030 | 10 | — | 0190-sliders.js |
| openPlot | 15040 | 213 | — | 0190-sliders.js |
| openPlotWith | 15261 | 30 | — | 0190-sliders.js |
| askEngine | 15296 | 4 | — | 0190-sliders.js |
| askNumber | 15305 | 4 | — | 0190-sliders.js |
| askText | 15311 | 1 | — | 0190-sliders.js |
| withoutC | 15315 | 8 | — | 0190-sliders.js |
| applyPending | 15324 | 45 | — | 0190-sliders.js |
| compute | 15369 | 98 | — | 0190-sliders.js |
| autoView | 15467 | 50 | — | 0190-sliders.js |
| ctlRoom | 15518 | 4 | — | 0190-sliders.js |
| withoutRoom | 15523 | 5 | — | 0190-sliders.js |
| gifRoom | 15529 | 5 | — | 0190-sliders.js |
| niceStep | 15534 | 6 | — | 0190-sliders.js |
| fmt | 15541 | 7 | — | 0190-sliders.js |
| gridValues | 15550 | 8 | — | 0190-sliders.js |
| viewOk | 15559 | 4 | — | 0190-sliders.js |
| draw | 15563 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15674 | 27 | — | 0190-sliders.js |
| shortValue | 15703 | 10 | — | 0190-sliders.js |
| zoom | 15713 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15744 | 134 | — | 0190-sliders.js |
| showPoint | 15878 | 22 | — | 0190-sliders.js |
| setItems | 15901 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15933 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15981 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15982 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15987 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16006 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16010 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16011 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16026 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16055 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16069 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16094 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16157 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16163 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16169 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16181 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16195 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16201 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16210 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16236 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16254 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16278 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16290 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16299 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16302 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16304 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16312 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16332 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16355 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16363 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16365 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16379 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16405 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16407 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16413 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16435 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16437 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16457 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16480 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16486 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16494 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16516 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16547 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16553 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16563 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16595 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16615 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16617 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16627 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16645 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16653 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16662 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16692 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16704 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16717 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16719 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16724 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16730 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16731 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16733 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16734 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16741 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16751 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16759 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16811 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16832 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16837 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16845 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16860 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16892 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16961 | 65 | — | 0230-area.js |
| syncAreaBox | 17027 | 8 | — | 0230-area.js |
| setAreaOpen | 17037 | 11 | — | 0230-area.js |
| revToggled | 17050 | 11 | — | 0230-area.js |
| revFailed | 17069 | 6 | — | 0230-area.js |
| revLit | 17075 | 1 | — | 0230-area.js |
| revTo3d | 17076 | 25 | — | 0230-area.js |
| revHint | 17103 | 13 | — | 0230-area.js |
| revReady | 17118 | 7 | — | 0230-area.js |
| buildShapes | 17129 | 27 | — | 0230-area.js |
| buildShapes2d | 17156 | 1 | — | 0230-area.js |
| drawShape2d | 17159 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17171 | 23 | — | 0230-area.js |
| areaG | 17194 | 1 | — | 0230-area.js |
| areaTyped | 17198 | 1 | — | 0230-area.js |
| areaPairChanged | 17199 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17271 | 16 | — | 0230-area.js |
| findCrossings | 17291 | 52 | — | 0230-area.js |
| crossingsOver | 17346 | 12 | — | 0230-area.js |
| short | 17359 | 1 | — | 0230-area.js |
| splitRoots | 17361 | 8 | — | 0230-area.js |
| computeArea | 17372 | 12 | — | 0230-area.js |
| areaNotDrawn | 17385 | 10 | — | 0230-area.js |
| areaKey | 17396 | 4 | — | 0230-area.js |
| showAreaMode | 17400 | 7 | — | 0230-area.js |
| setAreaMode | 17407 | 11 | — | 0230-area.js |
| revealArea | 17419 | 9 | — | 0230-area.js |
| computeAreaOnly | 17429 | 95 | — | 0230-area.js |
| seriesY | 17526 | 11 | — | 0230-area.js |
| drawArea | 17537 | 88 | — | 0230-area.js |
| fmtK | 17626 | 5 | — | 0230-area.js |
| revState | 17632 | 4 | — | 0230-area.js |
| revUndoable | 17636 | 12 | — | 0230-area.js |
| revRestore | 17648 | 7 | — | 0230-area.js |
| revOpen | 17656 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17675 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17676 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17678 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17683 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17695 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17698 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17711 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17726 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17775 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17782 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17789 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17800 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17823 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17844 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17858 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17868 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17872 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17927 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17929 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18075 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18102 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18193 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18339 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18371 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18384 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18400 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18401 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18403 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18415 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18428 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18435 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18439 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18450 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18656 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18673 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18839 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18857 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18860 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18884 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18904 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18911 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18936 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18949 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19015 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19128 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19163 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19176 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19206 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19228 | 1 | — | 0260-volume.js |
| shapeTo3d | 19230 | 7 | — | 0260-volume.js |
| buildVolume3d | 19237 | 146 | — | 0260-volume.js |
| volumeAuto | 19385 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19397 | 7 | — | 0260-volume.js |
| drawSphere | 19406 | 26 | — | 0260-volume.js |
| clearVolume | 19433 | 8 | — | 0260-volume.js |
| setVolumeShade | 19443 | 15 | — | 0260-volume.js |
| solidNow | 19466 | 7 | — | 0260-volume.js |
| showSolidValues | 19473 | 17 | — | 0260-volume.js |
| solidRefresh | 19491 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19496 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19503 | 30 | — | 0260-volume.js |
| volumeSetup | 19534 | 10 | — | 0260-volume.js |
| realRegion | 19554 | 10 | — | 0260-volume.js |
| findRealRegion | 19564 | 58 | — | 0260-volume.js |
| signChanges | 19623 | 9 | — | 0260-volume.js |
| polar | 19632 | 1 | — | 0260-volume.js |
| regionExpr | 19635 | 6 | — | 0260-volume.js |
| regionNumeric | 19643 | 10 | — | 0260-volume.js |
| regionDigits | 19654 | 1 | — | 0260-volume.js |
| regionExact | 19660 | 1 | — | 0260-volume.js |
| regionIntegral | 19663 | 8 | — | 0260-volume.js |
| aboutValue | 19672 | 1 | — | 0260-volume.js |
| computeVolume | 19675 | 32 | — | 0260-volume.js |
| encOffer | 19710 | 9 | — | 0260-volume.js |
| computeSurface | 19721 | 71 | — | 0260-volume.js |
| encD | 19815 | 1 | — | 0260-volume.js |
| encGrid | 19817 | 5 | — | 0260-volume.js |
| encParts | 19823 | 22 | — | 0260-volume.js |
| encEdge | 19847 | 14 | — | 0260-volume.js |
| nearSimples | 19862 | 12 | — | 0260-volume.js |
| nearSimple | 19874 | 1 | — | 0260-volume.js |
| shiftSq | 19876 | 1 | — | 0260-volume.js |
| encValues | 19878 | 1 | — | 0260-volume.js |
| encRound | 19880 | 39 | — | 0260-volume.js |
| encRect | 19921 | 33 | — | 0260-volume.js |
| encSum | 19956 | 28 | — | 0260-volume.js |
| encNumeric | 19986 | 6 | — | 0260-volume.js |
| encText | 19993 | 12 | — | 0260-volume.js |
| encExpr | 20007 | 13 | — | 0260-volume.js |
| encIntegral | 20022 | 20 | — | 0260-volume.js |
| encRegion | 20045 | 34 | — | 0260-volume.js |
| computeEnclosed | 20080 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20170 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20171 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20184 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20196 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20217 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20219 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20319 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20392 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20409 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20409 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20411 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20419 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20434 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20442 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20448 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20483 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20493 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20505 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20589 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20595 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20604 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20685 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20694 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20719 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20750 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20816 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20836 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20849 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20860 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20861 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20867 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20925 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20926 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20926 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20927 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20928 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20930 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20967 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20981 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20982 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20988 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21012 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21021 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21056 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21063 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21066 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21073 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21091 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21098 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21126 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21132 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21133 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21323 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21336 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21386 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21394 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21410 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21444 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21462 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21463 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21470 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21476 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21488 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21493 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21508 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21527 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21548 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21598 | 10 | — | 0290-3d-plot-1.js |
| labText | 21609 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21612 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21613 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21624 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21639 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21644 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21663 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21678 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21707 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21709 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21711 | 1 | — | 0290-3d-plot-1.js |
| digits | 21713 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21723 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21727 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21734 | 29 | — | 0290-3d-plot-1.js |
| digText | 21764 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21773 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21775 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21777 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21781 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21793 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21873 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21882 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21898 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21905 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22078 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22105 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22134 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22155 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22167 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22180 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22193 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22251 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22254 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22283 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22361 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22392 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22433 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22478 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22485 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22491 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22500 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22505 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22511 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22512 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22513 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22517 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22518 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22519 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22527 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22579 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22603 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22660 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22690 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22723 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22747 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22754 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22813 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22820 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23031 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23050 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23093 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23096 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23097 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23099 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23103 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23109 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23224 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23273 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23293 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23428 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23441 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23498 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23619 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23784 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23827 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24028 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24049 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24051 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24062 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24081 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24112 | 1 | — | 0310-3d-plot-3.js |
| pp | 24114 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24117 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24124 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24134 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24141 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24179 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24219 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24227 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24234 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24264 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24266 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24273 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24290 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24304 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24379 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24494 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24564 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24593 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24646 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24671 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24730 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24742 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24994 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24998 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25785 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25798 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25819 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25850 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26070 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26071 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26073 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26082 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26083 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26087 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26095 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26096 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26102 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26113 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26114 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26127 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26160 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26174 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26194 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26217 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26241 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26261 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26278 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26283 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26289 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26303 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26304 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26329 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26355 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26369 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26393 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26406 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26433 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26977 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26983 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26987 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26988 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26989 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26995 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27014 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27072 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27076 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27082 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27090 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27103 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27308 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27365 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27368 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27371 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27372 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27373 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27399 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27406 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27418 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27427 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27447 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27470 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27476 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27480 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27499 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27537 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27581 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27615 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27617 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27618 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27624 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27626 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27638 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27651 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27663 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27674 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27693 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27706 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27728 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27735 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27747 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27752 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27797 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27825 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27840 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27888 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28136 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28161 | 14 | — | 0380-user-definitions.js |
| noteNames | 28176 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28195 | 8 | — | 0380-user-definitions.js |
| noArgument | 28204 | 1 | — | 0380-user-definitions.js |
| savedForm | 28206 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28211 | 30 | — | 0380-user-definitions.js |
| renameDef | 28245 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28256 | 5 | — | 0380-user-definitions.js |
| defsNow | 28306 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28312 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28328 | 1 | — | 0380-user-definitions.js |
| openDefs | 28329 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28484 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28492 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28511 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28539 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28550 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28551 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28563 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28570 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28579 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28583 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28629 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28637 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28658 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28670 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28683 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28696 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28697 | 28 | — | 0400-history-search-selection.js |
| selKey | 28730 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28731 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28755 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28780 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28788 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28817 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28824 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28838 | 15 | — | 0400-history-search-selection.js |
| selMore | 28853 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28926 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28931 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28943 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28944 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28960 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28969 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29006 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29020 | 7 | — | 0410-memory-keys.js |
| showMemory | 29027 | 12 | — | 0410-memory-keys.js |
| memOp | 29045 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29065 | 1 | — | 0410-memory-keys.js |
| memRecall | 29074 | 3 | — | 0410-memory-keys.js |
| memAdd | 29079 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29151 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29169 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29184 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29201 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29206 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29223 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29233 | 5 | — | 0420-what-is-new.js |
| CARDS | 29240 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29249 | 5 | — | 0420-what-is-new.js |
| closeNews | 29256 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29257 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29301 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29324 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29325 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29328 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29339 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29341 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29369 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29375 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29383 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29388 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29397 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29447 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29449 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29465 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29475 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29485 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29493 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29495 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29516 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29538 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29556 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29565 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29582 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29585 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29591 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29600 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29610 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29621 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29646 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29650 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29657 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29678 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29679 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29693 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29699 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29705 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29720 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29824 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29831 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29859 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29865 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29874 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29881 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29888 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29894 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29899 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29904 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29905 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29906 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29915 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29920 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29931 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29938 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29962 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29965 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29979 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29980 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 29989 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30020 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30030 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30035 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30038 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30041 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30045 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30056 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30075 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30300 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30317 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30319 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30327 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30331 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30338 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30347 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30354 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30361 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30384 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30385 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30389 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30401 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30415 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30477 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30510 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30597 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30614 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30619 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30625 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30663 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30665 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30667 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30670 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30677 | 1 | — | 0440-everyday-calculations.js |
| grown | 30680 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30682 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30762 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30764 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30804 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30811 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30813 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30814 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30816 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30816 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30818 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30820 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30823 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30827 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30827 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30829 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30830 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30831 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30833 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30835 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30848 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30852 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30853 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30857 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30916 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 30928 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30938 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31036 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31110 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31161 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31238 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31282 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31292 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31354 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31361 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31363 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31383 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31384 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31385 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31387 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31390 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31391 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31437 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31452 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31456 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31462 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31468 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31515 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31531 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31533 | 5 | — | 0460-statistics-1.js |
| statNum | 31539 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31554 | 5 | — | 0460-statistics-1.js |
| statVal | 31563 | 4 | — | 0460-statistics-1.js |
| statPlain | 31575 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31586 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31598 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31610 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31623 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31630 | 4 | — | 0460-statistics-1.js |
| statMedian | 31640 | 1 | — | 0460-statistics-1.js |
| statSum | 31644 | 5 | — | 0460-statistics-1.js |
| statDevs | 31651 | 4 | — | 0460-statistics-1.js |
| statOne | 31656 | 17 | — | 0460-statistics-1.js |
| allSame | 31676 | 1 | — | 0460-statistics-1.js |
| statLine | 31679 | 17 | — | 0460-statistics-1.js |
| statR2 | 31699 | 9 | — | 0460-statistics-1.js |
| statModels | 31709 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31834 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31848 | 1 | — | 0460-statistics-1.js |
| notePut | 31849 | 1 | — | 0460-statistics-1.js |
| noteSum | 31850 | 1 | — | 0460-statistics-1.js |
| cellPut | 31853 | 1 | — | 0460-statistics-1.js |
| cellSum | 31854 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31855 | 21 | — | 0460-statistics-1.js |
| slipKey | 31904 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31906 | 155 | — | 0460-statistics-1.js |
| importDecode | 32078 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32096 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32117 | 7 | — | 0460-statistics-1.js |
| importParse | 32125 | 33 | — | 0460-statistics-1.js |
| importFailText | 32158 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32172 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32187 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32263 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32287 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32293 | 2 | — | 0460-statistics-1.js |
| noteWord | 32297 | 1 | — | 0460-statistics-1.js |
| noteUses | 32299 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32313 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33026 | 9 | — | 0470-statistics-2.js |
| DISTS | 33036 | 7 | — | 0470-statistics-2.js |
| distCheck | 33045 | 7 | — | 0470-statistics-2.js |
| distPdf | 33053 | 14 | — | 0470-statistics-2.js |
| distMoments | 33088 | 7 | — | 0470-statistics-2.js |
| distRange | 33095 | 8 | — | 0470-statistics-2.js |
| distExpr | 33109 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33124 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33144 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33187 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33215 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33231 | 8 | — | 0470-statistics-2.js |
| tickNum | 33239 | 1 | — | 0470-statistics-2.js |
| binStep | 33243 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33254 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33256 | 1 | — | 0470-statistics-2.js |
| statsNow | 33262 | 1 | — | 0470-statistics-2.js |
| statsWith | 33269 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33281 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33304 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33318 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34074 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34080 | 5 | — | 0470-statistics-2.js |
| unitKind | 34098 | 1 | — | 0470-statistics-2.js |
| convUnits | 34101 | 1 | — | 0470-statistics-2.js |
| unitShort | 34103 | 1 | — | 0470-statistics-2.js |
| unitName | 34105 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34107 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34108 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34110 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34112 | 4 | — | 0470-statistics-2.js |
| plainText | 34122 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34124 | 6 | — | 0470-statistics-2.js |
| currencySign | 34131 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34138 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34144 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34146 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34149 | 1 | — | 0470-statistics-2.js |
| unitParts | 34151 | 13 | — | 0470-statistics-2.js |
| unitWords | 34165 | 1 | — | 0470-statistics-2.js |
| unitFind | 34167 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34189 | 33 | — | 0470-statistics-2.js |
| openConverter | 34224 | 5 | — | 0470-statistics-2.js |
| convertPane | 34236 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34243 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34707 | 7 | — | 0480-tools-1.js |
| toolTexts | 34719 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34732 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34741 | 4 | — | 0480-tools-1.js |
| toolMoment | 34750 | 1 | — | 0480-tools-1.js |
| toolCopy | 34751 | 1 | — | 0480-tools-1.js |
| toolKeep | 34752 | 1 | — | 0480-tools-1.js |
| toolMemo | 34754 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34755 | 1 | — | 0480-tools-1.js |
| itApi | 34756 | 8 | — | 0480-tools-1.js |
| loadCAD | 34765 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34771 | 4 | — | 0480-tools-1.js |
| cadApi | 34775 | 12 | — | 0480-tools-1.js |
| openCAD | 34787 | 4 | — | 0480-tools-1.js |
| pickCad | 34793 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34818 | 8 | — | 0480-tools-1.js |
| cadArrived | 34826 | 26 | — | 0480-tools-1.js |
| loadAR | 34853 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34856 | 4 | — | 0480-tools-1.js |
| arApi | 34862 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34869 | 3 | — | 0480-tools-1.js |
| loadTech | 34875 | 4 | — | 0480-tools-1.js |
| jsonOf | 34879 | 1 | — | 0480-tools-1.js |
| techApi | 34880 | 23 | — | 0480-tools-1.js |
| openTech | 34903 | 3 | — | 0480-tools-1.js |
| openToolLine | 34907 | 1 | — | 0480-tools-1.js |
| itKindOf | 34912 | 17 | — | 0480-tools-1.js |
| itWork | 34929 | 4 | — | 0480-tools-1.js |
| itPreview | 34934 | 8 | — | 0480-tools-1.js |
| itCommit | 34943 | 13 | — | 0480-tools-1.js |
| updateItBand | 34959 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34975 | 3 | — | 0480-tools-1.js |
| useTool | 34978 | 12 | — | 0480-tools-1.js |
| toolRow | 34990 | 5 | — | 0480-tools-1.js |
| openTools | 34996 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35064 | 2 | — | 0480-tools-1.js |
| PV | 35067 | 23 | — | 0480-tools-1.js |
| PHYS | 35092 | 146 | — | 0480-tools-1.js |
| typedSig | 35240 | 8 | — | 0480-tools-1.js |
| sigRound | 35252 | 17 | — | 0480-tools-1.js |
| unitShow | 35270 | 1 | — | 0480-tools-1.js |
| supNum | 35271 | 1 | — | 0480-tools-1.js |
| unitDim | 35274 | 8 | — | 0480-tools-1.js |
| closedExpr | 35285 | 1 | — | 0480-tools-1.js |
| physValue | 35286 | 16 | — | 0480-tools-1.js |
| physParse | 35303 | 6 | — | 0480-tools-1.js |
| physAsk | 35322 | 1 | — | 0480-tools-1.js |
| physGate | 35324 | 25 | — | 0480-tools-1.js |
| physSolve | 35349 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35401 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35598 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35599 | 1 | — | 0480-tools-1.js |
| prRng | 35602 | 5 | — | 0480-tools-1.js |
| prGcd | 35607 | 1 | — | 0480-tools-1.js |
| prQ | 35608 | 1 | — | 0480-tools-1.js |
| prQtext | 35609 | 1 | — | 0480-tools-1.js |
| prPoly | 35612 | 9 | — | 0480-tools-1.js |
| prMake | 35622 | 75 | — | 0480-tools-1.js |
| prSteps | 35698 | 1 | — | 0480-tools-1.js |
| prAsk | 35699 | 6 | — | 0480-tools-1.js |
| prAnswer | 35706 | 8 | — | 0480-tools-1.js |
| prParts | 35715 | 7 | — | 0480-tools-1.js |
| prJudge | 35723 | 23 | — | 0480-tools-1.js |
| prHint | 35747 | 11 | — | 0480-tools-1.js |
| prRedo | 35758 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35759 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35760 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35764 | 2 | — | 0480-tools-1.js |
| prIsIT | 35766 | 1 | — | 0480-tools-1.js |
| prSub | 35767 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35768 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35769 | 76 | — | 0480-tools-1.js |
| prAskIT | 35845 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35871 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35883 | 18 | — | 0480-tools-1.js |
| prHintIT | 35902 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35930 | 32 | — | 0480-tools-1.js |
| itGoName | 36078 | 6 | — | 0490-tools-2.js |
| itGo | 36084 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36089 | 23 | — | 0490-tools-2.js |
| openITIndex | 36112 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36126 | 13 | — | 0490-tools-2.js |
| prPrint | 36139 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36149 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36259 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36343 | 1 | — | 0490-tools-2.js |
| cardOf | 36352 | 1 | — | 0490-tools-2.js |
| levelName | 36353 | 1 | — | 0490-tools-2.js |
| openLearn | 36354 | 31 | — | 0490-tools-2.js |
| cardGraph | 36386 | 37 | — | 0490-tools-2.js |
| cardExample | 36427 | 18 | — | 0490-tools-2.js |
| cardSection | 36445 | 1 | — | 0490-tools-2.js |
| symLearned | 36462 | 1 | — | 0490-tools-2.js |
| symDictInto | 36463 | 25 | — | 0490-tools-2.js |
| symExample | 36492 | 7 | — | 0490-tools-2.js |
| symSlider | 36500 | 28 | — | 0490-tools-2.js |
| openSymCard | 36529 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36556 | 33 | — | 0490-tools-2.js |
| openCard | 36590 | 35 | — | 0490-tools-2.js |
| autoArgs | 36626 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36627 | 27 | — | 0490-tools-2.js |
| keyWhere | 36658 | 8 | — | 0490-tools-2.js |
| howShown | 36666 | 1 | — | 0490-tools-2.js |
| howGo | 36667 | 1 | — | 0490-tools-2.js |
| howRow | 36668 | 9 | — | 0490-tools-2.js |
| cardForLine | 36678 | 24 | — | 0490-tools-2.js |
| cardKeys | 36703 | 1 | — | 0490-tools-2.js |
| cardHow | 36708 | 7 | — | 0490-tools-2.js |
| lsE | 36716 | 1 | — | 0490-tools-2.js |
| lsS | 36717 | 1 | — | 0490-tools-2.js |
| ownText | 36719 | 1 | — | 0490-tools-2.js |
| lessonFill | 36730 | 10 | — | 0490-tools-2.js |
| prHow | 36742 | 1 | — | 0490-tools-2.js |
| unitSheet | 36745 | 10 | — | 0490-tools-2.js |
| newestLine | 36758 | 1 | — | 0490-tools-2.js |
| openToolId | 36759 | 1 | — | 0490-tools-2.js |
| open3dTry | 36761 | 7 | — | 0490-tools-2.js |
| needLine | 36768 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36769 | 36 | — | 0490-tools-2.js |
| openAppCard | 36805 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36824 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36829 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36837 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36849 | 8 | — | 0500-lists.js |
| openLists | 36857 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36881 | 2 | — | 0510-result-actions.js |
| copyActs | 36883 | 1 | — | 0510-result-actions.js |
| valueSheet | 36884 | 6 | — | 0510-result-actions.js |
| resultSheet | 36898 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36911 | 7 | — | 0510-result-actions.js |
| keepResult | 36926 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36936 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37116 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37324 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37366 | 1 | — | 0520-settings.js |
| updateChips | 37367 | 12 | — | 0520-settings.js |
| fitBar | 37387 | 6 | — | 0520-settings.js |
| fitEntry | 37412 | 33 | — | 0520-settings.js |
| fieldInSight | 37447 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37457 | 10 | — | 0520-settings.js |
| precisionOther | 37468 | 6 | — | 0520-settings.js |
| cycle | 37474 | 7 | — | 0520-settings.js |
| quickNow | 37485 | 1 | — | 0520-settings.js |
| quickSheet | 37486 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37508 | 6 | — | 0520-settings.js |
| saveSettings | 37519 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37537 | 5 | — | 0530-about.js |
| shareApp | 37543 | 6 | — | 0530-about.js |
| sendFeedback | 37551 | 9 | — | 0530-about.js |
| openAbout | 37560 | 53 | — | 0530-about.js |
| loadLicenses | 37614 | 10 | — | 0530-about.js |
| openLicenses | 37624 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37653 | 1 | — | 0540-pro.js |
| proPrompt | 37659 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37696 | 5 | — | 0540-pro.js |
| openTerms | 37704 | 1 | — | 0540-pro.js |
| cautionLine | 37710 | 4 | — | 0540-pro.js |
| joinSentences | 37715 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37720 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37732 | 1 | — | 0540-pro.js |
| PRO_LINE | 37734 | 24 | — | 0540-pro.js |
| PRO_INFO | 37759 | 32 | — | 0540-pro.js |
| proFeatures | 37795 | 7 | — | 0540-pro.js |
| proIco | 37825 | 6 | — | 0540-pro.js |
| freeFeatures | 37832 | 6 | — | 0540-pro.js |
| openPro | 37838 | 7 | — | 0540-pro.js |
| proStrip | 37849 | 18 | — | 0540-pro.js |
| fillPro | 37867 | 78 | — | 0540-pro.js |
| buyPro | 37945 | 4 | — | 0540-pro.js |
| restorePro | 37949 | 5 | — | 0540-pro.js |
| proChanged | 37955 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37971 | 30 | — | 0550-export.js |
| plainNumber | 38006 | 4 | — | 0550-export.js |
| clearHistImport | 38018 | 4 | histImport | 0550-export.js |
| importHistory | 38022 | 6 | histImport | 0550-export.js |
| csvContext | 38043 | 6 | — | 0550-export.js |
| readContext | 38049 | 13 | — | 0550-export.js |
| mapSnapshot | 38062 | 1 | — | 0550-export.js |
| fitFormOk | 38067 | 1 | — | 0550-export.js |
| histArith | 38068 | 1 | — | 0550-export.js |
| histValueOk | 38069 | 1 | — | 0550-export.js |
| saysExact | 38072 | 1 | — | 0550-export.js |
| keptValueOk | 38073 | 1 | — | 0550-export.js |
| histDec | 38081 | 1 | — | 0550-export.js |
| histStale | 38092 | 1 | — | 0550-export.js |
| histOwn | 38094 | 1 | — | 0550-export.js |
| histKindCell | 38095 | 1 | — | 0550-export.js |
| histValueCell | 38103 | 1 | — | 0550-export.js |
| histSolFits | 38106 | 9 | — | 0550-export.js |
| histValueFits | 38118 | 21 | — | 0550-export.js |
| histToolFromFile | 38143 | 15 | — | 0550-export.js |
| exprForm | 38162 | 1 | — | 0550-export.js |
| histKeyExpr | 38163 | 1 | — | 0550-export.js |
| histFromComma | 38165 | 7 | — | 0550-export.js |
| histFromFile | 38176 | 6 | — | 0550-export.js |
| histExprFromFile | 38185 | 4 | — | 0550-export.js |
| histMinute | 38191 | 1 | — | 0550-export.js |
| histFileSame | 38204 | 23 | — | 0550-export.js |
| histAnswerKey | 38230 | 6 | — | 0550-export.js |
| histSameLine | 38239 | 2 | — | 0550-export.js |
| renumberRead | 38245 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38260 | 6 | — | 0550-export.js |
| parseHistoryFile | 38267 | 100 | — | 0550-export.js |
| histCsvKey | 38392 | 1 | — | 0550-export.js |
| readHistoryFile | 38401 | 85 | histPinned | 0550-export.js |
| historyFileText | 38490 | 1 | — | 0550-export.js |
| exportHistory | 38493 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38517 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38522 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38530 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38540 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38546 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38555 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38573 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38603 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38626 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38638 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38649 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38690 | 7 | — | 0570-back-pause.js |
| resetKeys | 38701 | 5 | — | 0570-back-pause.js |
| resetSheet | 38706 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38731 | 12 | — | 0570-back-pause.js |
| undoReady | 38745 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38749 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38751 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38754 | 7 | — | 0570-back-pause.js |
| resetAll | 38761 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38791 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38800 | 23 | — | 0570-back-pause.js |
| defsOf | 38823 | 1 | — | 0570-back-pause.js |
| namesGone | 38825 | 10 | — | 0570-back-pause.js |
| putBackLater | 38838 | 7 | — | 0570-back-pause.js |
| lostSheet | 38847 | 10 | — | 0570-back-pause.js |
| resetUndo | 38857 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38918 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38927 | 4 | — | 0570-back-pause.js |
| plainObj | 38931 | 1 | — | 0570-back-pause.js |
| keptInner | 38933 | 1 | — | 0570-back-pause.js |
| nameOk | 38935 | 1 | — | 0570-back-pause.js |
| textOk | 38936 | 1 | — | 0570-back-pause.js |
| defVarOk | 38937 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38938 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38941 | 2 | — | 0570-back-pause.js |
| backupValue | 38944 | 57 | — | 0570-back-pause.js |
| backupCheck | 39004 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39053 | 4 | — | 0570-back-pause.js |
| utf8Size | 39078 | 10 | — | 0570-back-pause.js |
| megabytes | 39088 | 1 | — | 0570-back-pause.js |
| groupedInt | 39089 | 1 | — | 0570-back-pause.js |
| backupOver | 39091 | 35 | — | 0570-back-pause.js |
| backupData | 39127 | 24 | — | 0570-back-pause.js |
| backupExport | 39151 | 31 | — | 0570-back-pause.js |
| backupSaved | 39183 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39197 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39215 | 13 | — | 0570-back-pause.js |
| backupArrived | 39229 | 7 | — | 0570-back-pause.js |
| backupSheet | 39237 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39267 | 1 | — | 0570-back-pause.js |
| defineEach | 39269 | 13 | — | 0570-back-pause.js |
| backupApply | 39282 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39333 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39334 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39367 | 3 | — | 0580-boot.js |
| activeSkin | 39370 | 1 | — | 0580-boot.js |
| skinFace | 39372 | 6 | — | 0580-boot.js |
| openSettingAt | 39379 | 8 | — | 0580-boot.js |
| openThemes | 39388 | 5 | — | 0580-boot.js |
| closeSkinTip | 39398 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39399 | 21 | skinTip | 0580-boot.js |
| tellBars | 39423 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39433 | 7 | — | 0580-boot.js |
| addKeyHint | 39441 | 4 | — | 0580-boot.js |
| syncKeyHints | 39445 | 6 | — | 0580-boot.js |
| fitKeyHints | 39453 | 13 | — | 0580-boot.js |
| applyTheme | 39467 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39498 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39523 | 18 | — | 0580-boot.js |
| chooseLanguage | 39544 | 5 | — | 0580-boot.js |
| langAutoLabel | 39550 | 5 | — | 0580-boot.js |
| langAutoNote | 39555 | 1 | — | 0580-boot.js |
| setLanguage | 39556 | 27 | — | 0580-boot.js |
| laterScript | 39612 | 23 | — | 0580-boot.js |
| holdTaps | 39637 | 18 | — | 0580-boot.js |
| readKatex | 39656 | 19 | — | 0580-boot.js |
| wordsMoved | 39679 | 7 | — | 0580-boot.js |
| afterStart | 39686 | 1 | — | 0580-boot.js |
| boot | 39687 | 37 | — | 0580-boot.js |
| startEngine | 39726 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39728 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39775 | 7 | — | 0580-boot.js |
