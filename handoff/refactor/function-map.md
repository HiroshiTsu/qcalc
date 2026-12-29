# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,830、ページの関数の一番上の関数 1,830、共有の変数（let）122。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25018 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33368 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32363 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26438 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5981 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34291 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24762 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27893 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30148 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15085 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37153 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18470 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27108 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23847 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9967 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21153 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35442 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22840 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21925 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18693 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12466 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23639 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31956 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28329 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19257 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35137 | 146 | tools | 0480-tools-1.js |
| revShells | 17949 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18213 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5279 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15789 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12636 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1953 | 10 | 11 | addToolLine, closeHistWide, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret |
| editTarget | 2950 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1774 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11707 | 42 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1960 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2453 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28510 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9075 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28622 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32235 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1957 | 60 | 2 | keepLine, releaseKept |
| histSel | 1934 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1962 | 8 | 2 | liveCell, liveCellOff |
| page | 2244 | 8 | 2 | setPage, settingsChanged |
| histWide | 1934 | 7 | 2 | closeHistWide, openHistWide |
| sugData | 13826 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1936 | 5 | 2 | memAdd, memOp |
| backupTip | 39356 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1934 | 4 | 2 | closeNews, showNews |
| fromBand | 1963 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5903 | 4 | 2 | commit, commitWork |
| stopping | 5903 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| autoFolded | 2033 | 3 | 2 | autoFold, foldKeys |
| skinTip | 39421 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1962 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3745 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5903 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13147 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13826 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38047 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38661 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3745 | 13 | 1 | tryEngine |
| ansNos | 1792 | 10 | 1 | setAnsNos |
| keysFolded | 2497 | 7 | 1 | foldKeys |
| PRO | 1332 | 6 | 1 | proChanged |
| dualKeys | 2453 | 6 | 1 | applyDualKeys |
| rpnKeys | 2408 | 5 | 1 | buildKeypad |
| histTouching | 1976 | 4 | 1 | histTouchEnd |
| digitsSeen | 29564 | 4 | 1 | digitsMark |
| histQuery | 1934 | 3 | 1 | closeHistSearch |
| histReveal | 1966 | 3 | 1 | revealHistLine |
| pinch | 2093 | 3 | 1 | bindPinch |
| engineName | 37559 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2625 | 2 | 1 | progBand |
| rpnEl | 2825 | 2 | 1 | rpnPaint |
| previewTimer | 3745 | 2 | 1 | exprChanged |
| busyTimer | 5903 | 2 | 1 | commitWork |
| flashTimer | 6274 | 2 | 1 | flashRecorded |
| iRad | 16203 | 2 | 1 | computeCurveSolid |
| engineError | 37559 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |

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
| formatProblem | 1283 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1333 | 8 | — | 0060-pro.js |
| proOffered | 1341 | 1 | — | 0060-pro.js |
| hasPro | 1342 | 1 | — | 0060-pro.js |
| proGate | 1413 | 6 | — | 0060-pro.js |
| maxPrecision | 1419 | 1 | — | 0060-pro.js |
| try3dLeft | 1429 | 4 | — | 0060-pro.js |
| can3d | 1433 | 1 | — | 0060-pro.js |
| may3d | 1435 | 1 | — | 0060-pro.js |
| open3dOk | 1437 | 6 | — | 0060-pro.js |
| startTry3d | 1443 | 6 | — | 0060-pro.js |
| endTry3d | 1450 | 7 | — | 0060-pro.js |
| showTry3d | 1457 | 1 | — | 0060-pro.js |
| trycadLeft | 1462 | 1 | — | 0060-pro.js |
| trycadMark | 1466 | 1 | — | 0060-pro.js |
| trycadWasOn | 1467 | 1 | — | 0060-pro.js |
| cadOk | 1468 | 12 | — | 0060-pro.js |
| endTrycad | 1480 | 6 | — | 0060-pro.js |
| left3d | 1488 | 6 | — | 0060-pro.js |
| reviewApi | 1518 | 4 | — | 0060-pro.js |
| reviewRec | 1522 | 1 | — | 0060-pro.js |
| installTime | 1530 | 6 | — | 0060-pro.js |
| reviewWhy | 1537 | 22 | — | 0060-pro.js |
| reviewMoment | 1560 | 6 | — | 0060-pro.js |
| askReview | 1566 | 6 | — | 0060-pro.js |
| reviewNote | 1572 | 1 | — | 0060-pro.js |
| noteUse | 1578 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1583 | 9 | — | 0060-pro.js |
| reviewDone | 1593 | 7 | — | 0060-pro.js |
| decimalsOnly | 1607 | 1 | — | 0060-pro.js |
| withFraction | 1609 | 1 | — | 0060-pro.js |
| optsFor | 1610 | 4 | — | 0060-pro.js |
| addNotes | 1617 | 4 | — | 0060-pro.js |
| exactBeside | 1624 | 4 | — | 0060-pro.js |
| plainerForms | 1628 | 19 | — | 0060-pro.js |
| engineOpts | 1647 | 7 | — | 0060-pro.js |
| timeLimit | 1679 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1697 | 14 | — | 0070-history.js |
| histLineCheck | 1739 | 16 | — | 0070-history.js |
| validAnsNo | 1755 | 1 | — | 0070-history.js |
| histNoOf | 1773 | 1 | — | 0070-history.js |
| numberLines | 1776 | 6 | histNo | 0070-history.js |
| ansSkip | 1791 | 1 | — | 0070-history.js |
| setAnsNos | 1800 | 4 | ansNos | 0070-history.js |
| ansOf | 1806 | 13 | — | 0070-history.js |
| ansFollowHistory | 1821 | 9 | — | 0070-history.js |
| ansOfNow | 1831 | 7 | — | 0070-history.js |
| keepAsAns | 1840 | 15 | — | 0070-history.js |
| ansAgain | 1855 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1878 | 6 | — | 0070-history.js |
| ansNowAt | 1885 | 6 | — | 0070-history.js |
| toAsk | 1906 | 1 | — | 0070-history.js |
| askUses | 1907 | 16 | — | 0070-history.js |
| saveHistoryNow | 1924 | 1 | — | 0070-history.js |
| trimHistory | 1927 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1987 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1993 | 1 | — | 0080-elements-1.js |
| histUser | 1994 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1995 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2021 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2036 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2047 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2069 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2075 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2094 | 1 | — | 0080-elements-1.js |
| pinchApply | 2097 | 9 | — | 0080-elements-1.js |
| freezeLong | 2110 | 9 | — | 0080-elements-1.js |
| thawLong | 2119 | 1 | — | 0080-elements-1.js |
| bindPinch | 2120 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2230 | 1 | — | 0080-elements-1.js |
| makeKey | 2269 | 46 | — | 0080-elements-1.js |
| bindPress | 2318 | 25 | — | 0080-elements-1.js |
| openVarPop | 2346 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFields | 2392 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2409 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2455 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2478 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2479 | 12 | — | 0080-elements-1.js |
| foldKeys | 2498 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2514 | 35 | — | 0080-elements-1.js |
| setPage | 2549 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2562 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2575 | 9 | — | 0080-elements-1.js |
| progOn | 2595 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2596 | 4 | — | 0080-elements-1.js |
| progType | 2601 | 7 | — | 0080-elements-1.js |
| progInt | 2609 | 5 | — | 0080-elements-1.js |
| progParts | 2614 | 11 | — | 0080-elements-1.js |
| progBand | 2626 | 10 | progEl | 0080-elements-1.js |
| progSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnClean | 2652 | 10 | — | 0080-elements-1.js |
| rpnItem | 2663 | 8 | — | 0080-elements-1.js |
| rpnLine | 2672 | 1 | — | 0080-elements-1.js |
| rpnFill | 2674 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2681 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2688 | 1 | — | 0080-elements-1.js |
| rpnSave | 2690 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2691 | 1 | — | 0080-elements-1.js |
| rpnKey | 2695 | 7 | — | 0080-elements-1.js |
| rpnArg | 2705 | 14 | — | 0080-elements-1.js |
| rpnWork | 2722 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2732 | 1 | — | 0080-elements-1.js |
| rpnTake | 2733 | 16 | — | 0080-elements-1.js |
| rpnOp | 2749 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2774 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2785 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2796 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2802 | 7 | — | 0080-elements-1.js |
| rpnShown | 2813 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2826 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2855 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2858 | 6 | — | 0080-elements-1.js |
| progRefresh | 2865 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2870 | 37 | — | 0080-elements-1.js |
| stepArrow | 2910 | 1 | — | 0080-elements-1.js |
| setExpr | 2942 | 5 | — | 0080-elements-1.js |
| nfOpts | 2951 | 1 | — | 0080-elements-1.js |
| tgt | 2955 | 1 | — | 0080-elements-1.js |
| boxed | 2955 | 1 | — | 0080-elements-1.js |
| targetChanged | 2958 | 1 | — | 0080-elements-1.js |
| boxSelected | 2960 | 1 | — | 0080-elements-1.js |
| stepOver | 2962 | 1 | — | 0080-elements-1.js |
| insert | 2963 | 34 | — | 0080-elements-1.js |
| naturalKey | 3002 | 17 | — | 0080-elements-1.js |
| naturalMove | 3021 | 11 | — | 0080-elements-1.js |
| mlOn | 3040 | 1 | — | 0080-elements-1.js |
| mlSetup | 3051 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3082 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3084 | 1 | — | 0080-elements-1.js |
| mlFromField | 3088 | 22 | — | 0080-elements-1.js |
| mlPlain | 3110 | 5 | — | 0080-elements-1.js |
| mlChanged | 3117 | 9 | — | 0080-elements-1.js |
| mlText | 3126 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3127 | 2 | — | 0080-elements-1.js |
| mlWords | 3130 | 5 | — | 0080-elements-1.js |
| mlInsert | 3136 | 14 | — | 0080-elements-1.js |
| mlAction | 3151 | 8 | — | 0080-elements-1.js |
| action | 3159 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3247 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3362 | 14 | — | 0080-elements-1.js |
| autosize | 3376 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3398 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3405 | 15 | — | 0080-elements-1.js |
| revealX | 3420 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3443 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3478 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3479 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3515 | 1 | — | 0086-key-modes.js |
| kmParen | 3517 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3523 | 5 | — | 0086-key-modes.js |
| kmBuild | 3528 | 12 | — | 0086-key-modes.js |
| firstModes | 3549 | 5 | — | 0086-key-modes.js |
| kmTitle | 3562 | 1 | — | 0086-key-modes.js |
| kmChoose | 3563 | 5 | — | 0086-key-modes.js |
| kmSet | 3568 | 5 | — | 0086-key-modes.js |
| kmSync | 3574 | 23 | — | 0086-key-modes.js |
| kmLeave | 3598 | 1 | — | 0086-key-modes.js |
| focusExpr | 3599 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3613 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3633 | 9 | — | 0090-elements-2.js |
| givenRead | 3649 | 61 | — | 0090-elements-2.js |
| stopped | 3711 | 1 | — | 0090-elements-2.js |
| partOnly | 3713 | 14 | — | 0090-elements-2.js |
| leftOver | 3728 | 4 | — | 0090-elements-2.js |
| normalizeField | 3735 | 7 | — | 0090-elements-2.js |
| draftNow | 3747 | 1 | — | 0090-elements-2.js |
| syncTyping | 3788 | 1 | — | 0090-elements-2.js |
| widthsNow | 3793 | 1 | — | 0090-elements-2.js |
| exprChanged | 3796 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3820 | 1 | — | 0090-elements-2.js |
| asRead | 3821 | 1 | — | 0090-elements-2.js |
| treeProblem | 3829 | 28 | — | 0090-elements-2.js |
| isOpen | 3858 | 1 | — | 0090-elements-2.js |
| updateMathView | 3862 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3895 | 9 | — | 0090-elements-2.js |
| mathMarks | 3907 | 9 | — | 0090-elements-2.js |
| naturalSource | 3922 | 8 | — | 0090-elements-2.js |
| revealAt | 3930 | 10 | — | 0090-elements-2.js |
| revealIn | 3941 | 5 | — | 0090-elements-2.js |
| inputNotes | 3992 | 72 | — | 0090-elements-2.js |
| withNotes | 4066 | 10 | — | 0090-elements-2.js |
| previewFor | 4078 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4103 | 9 | — | 0090-elements-2.js |
| previewRefs | 4115 | 9 | — | 0090-elements-2.js |
| stopPreview | 4126 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4127 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4166 | 17 | — | 0090-elements-2.js |
| resultOf | 4185 | 1 | — | 0090-elements-2.js |
| shownText | 4186 | 6 | — | 0090-elements-2.js |
| displayResult | 4192 | 7 | — | 0090-elements-2.js |
| typedAgain | 4203 | 5 | — | 0090-elements-2.js |
| copyResultText | 4208 | 5 | — | 0090-elements-2.js |
| latexOf | 4216 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4250 | 20 | — | 0090-elements-2.js |
| ungroupText | 4272 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4278 | 4 | — | 0090-elements-2.js |
| resultText | 4282 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4293 | 40 | — | 0090-elements-2.js |
| supText | 4346 | 1 | — | 0090-elements-2.js |
| topApprox | 4348 | 13 | — | 0090-elements-2.js |
| answerWords | 4364 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4372 | 1 | — | 0090-elements-2.js |
| solved | 4373 | 1 | — | 0090-elements-2.js |
| resultLines | 4382 | 7 | — | 0090-elements-2.js |
| hasUnits | 4390 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4398 | 7 | — | 0090-elements-2.js |
| numberNodes | 4408 | 41 | — | 0090-elements-2.js |
| plainInto | 4450 | 14 | — | 0090-elements-2.js |
| groupText | 4470 | 14 | — | 0090-elements-2.js |
| mathWords | 4488 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4552 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4583 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4620 | 13 | — | 0090-elements-2.js |
| showResult | 4634 | 9 | — | 0090-elements-2.js |
| nearFit | 4643 | 12 | — | 0090-elements-2.js |
| showOnly | 4655 | 20 | — | 0090-elements-2.js |
| showReply | 4675 | 1 | — | 0090-elements-2.js |
| fitLines | 4678 | 37 | — | 0090-elements-2.js |
| isMathWord | 4718 | 1 | — | 0090-elements-2.js |
| mathResult | 4721 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4936 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4937 | 6 | — | 0090-elements-2.js |
| argName | 5023 | 8 | — | 0090-elements-2.js |
| argNames | 5031 | 1 | — | 0090-elements-2.js |
| kindText | 5032 | 7 | — | 0090-elements-2.js |
| localMessage | 5041 | 16 | — | 0090-elements-2.js |
| sayable | 5065 | 1 | — | 0090-elements-2.js |
| POLE | 5066 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5067 | 1 | — | 0090-elements-2.js |
| typedCall | 5069 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5073 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5084 | 1 | — | 0100-giac-1.js |
| casKind | 5088 | 4 | — | 0100-giac-1.js |
| lateReply | 5092 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5094 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5107 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5108 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5118 | 7 | — | 0100-giac-1.js |
| casHint | 5126 | 13 | — | 0100-giac-1.js |
| casLoad | 5142 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5146 | 9 | — | 0100-giac-1.js |
| casFailText | 5157 | 1 | — | 0100-giac-1.js |
| casPlain | 5164 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5165 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5170 | 6 | — | 0100-giac-1.js |
| casChecks | 5179 | 1 | — | 0100-giac-1.js |
| casSame | 5180 | 1 | — | 0100-giac-1.js |
| casClose | 5180 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5181 | 1 | — | 0100-giac-1.js |
| casCheck | 5181 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5188 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5218 | 21 | — | 0100-giac-1.js |
| casAngled | 5244 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5250 | 16 | — | 0100-giac-1.js |
| casSigned | 5269 | 9 | — | 0100-giac-1.js |
| casTry | 5279 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5427 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5450 | 65 | — | 0100-giac-1.js |
| whyNone | 5516 | 6 | — | 0100-giac-1.js |
| topArgs | 5523 | 10 | — | 0100-giac-1.js |
| orderNote | 5535 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5538 | 1 | — | 0100-giac-1.js |
| engineForm | 5539 | 1 | — | 0100-giac-1.js |
| exactAgain | 5550 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5561 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5599 | 15 | — | 0100-giac-1.js |
| quantityName | 5614 | 1 | — | 0100-giac-1.js |
| dimText | 5616 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5628 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5638 | 11 | — | 0100-giac-1.js |
| targetOf | 5650 | 19 | — | 0100-giac-1.js |
| dimSum | 5670 | 1 | — | 0100-giac-1.js |
| powersOf | 5671 | 1 | — | 0100-giac-1.js |
| sourceOf | 5673 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5692 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5693 | 1 | — | 0100-giac-1.js |
| otherKind | 5694 | 1 | — | 0100-giac-1.js |
| nearKind | 5697 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5755 | 25 | — | 0100-giac-1.js |
| showPreview | 5788 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5798 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5799 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5800 | 39 | — | 0100-giac-1.js |
| inchHint | 5842 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5856 | 1 | — | 0100-giac-1.js |
| symbolNote | 5859 | 21 | — | 0100-giac-1.js |
| inNote | 5881 | 4 | — | 0100-giac-1.js |
| inchNote | 5885 | 10 | — | 0100-giac-1.js |
| cutMessage | 5896 | 6 | — | 0100-giac-1.js |
| STARTING | 5903 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5918 | 1 | — | 0100-giac-1.js |
| fieldStep | 5919 | 1 | — | 0100-giac-1.js |
| later | 5920 | 1 | — | 0100-giac-1.js |
| waits | 5921 | 1 | — | 0100-giac-1.js |
| commit | 5942 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5961 | 5 | — | 0100-giac-1.js |
| unanswered | 5968 | 7 | — | 0100-giac-1.js |
| exactCame | 5978 | 3 | — | 0100-giac-1.js |
| commitWork | 5981 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6266 | 1 | — | 0100-giac-1.js |
| keptStale | 6267 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6271 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6275 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6286 | 11 | — | 0100-giac-1.js |
| keepLine | 6297 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6338 | 20 | — | 0100-giac-1.js |
| releaseKept | 6360 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6393 | 1 | — | 0100-giac-1.js |
| keptCut | 6400 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6451 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6476 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6509 | 16 | — | 0100-giac-1.js |
| definitionKept | 6527 | 23 | — | 0100-giac-1.js |
| definitionMade | 6550 | 11 | — | 0100-giac-1.js |
| setInput | 6561 | 12 | — | 0100-giac-1.js |
| hasAns | 6579 | 1 | — | 0110-giac-2.js |
| ansResolved | 6580 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6601 | 7 | — | 0110-giac-2.js |
| announce | 6633 | 7 | — | 0110-giac-2.js |
| formBoxes | 6666 | 1 | — | 0110-giac-2.js |
| cfRow | 6668 | 1 | — | 0110-giac-2.js |
| cfCol | 6669 | 1 | — | 0110-giac-2.js |
| cfOp | 6670 | 1 | — | 0110-giac-2.js |
| cfBig | 6671 | 1 | — | 0110-giac-2.js |
| cfT | 6672 | 1 | — | 0110-giac-2.js |
| cfLbl | 6673 | 1 | — | 0110-giac-2.js |
| textWidth | 6773 | 1 | — | 0110-giac-2.js |
| cfTeX | 6775 | 1 | — | 0110-giac-2.js |
| renderTeX | 6776 | 4 | — | 0110-giac-2.js |
| scanBox | 6784 | 11 | — | 0110-giac-2.js |
| boxText | 6796 | 5 | — | 0110-giac-2.js |
| asUnknown | 6804 | 5 | — | 0110-giac-2.js |
| formUnknown | 6812 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6814 | 9 | — | 0110-giac-2.js |
| formVar | 6824 | 5 | — | 0110-giac-2.js |
| formValue | 6829 | 10 | — | 0110-giac-2.js |
| eqNames | 6840 | 4 | — | 0110-giac-2.js |
| countEq | 6844 | 1 | — | 0110-giac-2.js |
| formProblems | 6846 | 36 | — | 0110-giac-2.js |
| formMissing | 6883 | 9 | — | 0110-giac-2.js |
| openForm | 6893 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7016 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7078 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7102 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7152 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7156 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7191 | 7 | — | 0110-giac-2.js |
| showCellPos | 7198 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7203 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7232 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7242 | 1 | — | 0110-giac-2.js |
| buildEquations | 7243 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7277 | 2 | — | 0110-giac-2.js |
| removeEquation | 7279 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7290 | 6 | — | 0110-giac-2.js |
| eqSide | 7297 | 5 | — | 0110-giac-2.js |
| solveExpr | 7302 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7316 | 4 | — | 0110-giac-2.js |
| closeForm | 7320 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7332 | 4 | — | 0110-giac-2.js |
| focusBox | 7339 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7348 | 11 | — | 0110-giac-2.js |
| formEnter | 7362 | 17 | — | 0110-giac-2.js |
| formChanged | 7379 | 68 | — | 0110-giac-2.js |
| revealResult | 7451 | 14 | — | 0110-giac-2.js |
| formInsert | 7466 | 16 | — | 0110-giac-2.js |
| formCalculate | 7482 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7515 | 8 | — | 0110-giac-2.js |
| formRestore | 7523 | 8 | — | 0110-giac-2.js |
| formRemember | 7532 | 19 | — | 0110-giac-2.js |
| keepDraft | 7554 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7559 | 5 | — | 0110-giac-2.js |
| formStep | 7565 | 14 | — | 0110-giac-2.js |
| formClear | 7579 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7590 | 23 | — | 0110-giac-2.js |
| matrixCells | 7614 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7624 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7637 | 8 | — | 0110-giac-2.js |
| tableIn | 7654 | 18 | — | 0110-giac-2.js |
| splitRow | 7672 | 1 | — | 0110-giac-2.js |
| pasteValue | 7688 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7696 | 10 | — | 0110-giac-2.js |
| pastedValues | 7707 | 7 | — | 0110-giac-2.js |
| pastedCells | 7715 | 8 | — | 0110-giac-2.js |
| pasteText | 7725 | 6 | — | 0110-giac-2.js |
| clipApi | 7734 | 1 | — | 0110-giac-2.js |
| clipShow | 7737 | 4 | — | 0110-giac-2.js |
| clipLook | 7741 | 8 | — | 0110-giac-2.js |
| clipPaste | 7749 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7762 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7831 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7840 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7869 | 27 | — | 0110-giac-2.js |
| parseBlock | 7897 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7911 | 21 | — | 0110-giac-2.js |
| formPaste | 7932 | 28 | — | 0110-giac-2.js |
| splitTop | 7962 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7973 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8016 | 9 | — | 0110-giac-2.js |
| hasX | 8031 | 1 | — | 0110-giac-2.js |
| r6 | 8032 | 1 | — | 0110-giac-2.js |
| eqVars | 8033 | 4 | — | 0110-giac-2.js |
| formGraphable | 8037 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8057 | 12 | — | 0110-giac-2.js |
| around | 8069 | 1 | — | 0110-giac-2.js |
| pairText | 8071 | 1 | — | 0110-giac-2.js |
| formGraph | 8072 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8156 | 11 | — | 0120-giac-3.js |
| plotSystem | 8168 | 15 | — | 0120-giac-3.js |
| matrixRows | 8194 | 15 | — | 0120-giac-3.js |
| graphRoute | 8209 | 39 | — | 0120-giac-3.js |
| graphOf | 8248 | 23 | — | 0120-giac-3.js |
| graphLabel | 8272 | 2 | — | 0120-giac-3.js |
| plottable | 8279 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8288 | 1 | — | 0120-giac-3.js |
| beforeClose | 8290 | 4 | — | 0120-giac-3.js |
| selectBox | 8296 | 17 | — | 0120-giac-3.js |
| firstPart | 8315 | 1 | — | 0120-giac-3.js |
| referenceParts | 8329 | 1 | — | 0120-giac-3.js |
| referenceText | 8330 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8331 | 1 | — | 0120-giac-3.js |
| lineRefs | 8333 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8334 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8361 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8383 | 1 | — | 0120-giac-3.js |
| asValue | 8386 | 1 | — | 0120-giac-3.js |
| refsPut | 8388 | 23 | — | 0120-giac-3.js |
| putAns | 8417 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8428 | 1 | — | 0120-giac-3.js |
| isOwnName | 8439 | 1 | — | 0120-giac-3.js |
| ansApart | 8440 | 1 | — | 0120-giac-3.js |
| ansFixed | 8441 | 12 | — | 0120-giac-3.js |
| ansNot | 8453 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8467 | 1 | — | 0120-giac-3.js |
| hasConstant | 8500 | 4 | — | 0120-giac-3.js |
| rowValue | 8505 | 9 | — | 0120-giac-3.js |
| wrapValue | 8519 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8522 | 7 | — | 0120-giac-3.js |
| roundHowText | 8530 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8536 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8542 | 1 | — | 0120-giac-3.js |
| sureZeros | 8547 | 6 | — | 0120-giac-3.js |
| endsOf | 8554 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8558 | 1 | — | 0120-giac-3.js |
| farFrom | 8560 | 8 | — | 0120-giac-3.js |
| halfUlp | 8569 | 1 | — | 0120-giac-3.js |
| keptValue | 8577 | 11 | — | 0120-giac-3.js |
| applyUnc | 8590 | 1 | — | 0120-giac-3.js |
| settlePM | 8595 | 1 | — | 0120-giac-3.js |
| settleUnc | 8600 | 24 | — | 0120-giac-3.js |
| pmRight | 8641 | 1 | — | 0120-giac-3.js |
| lossKind | 8642 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8657 | 1 | — | 0120-giac-3.js |
| lossFound | 8661 | 18 | — | 0120-giac-3.js |
| settleLoss | 8681 | 35 | — | 0120-giac-3.js |
| lossPreview | 8718 | 6 | — | 0120-giac-3.js |
| decParts | 8726 | 1 | — | 0120-giac-3.js |
| sigDigits | 8728 | 1 | — | 0120-giac-3.js |
| roundSig | 8730 | 1 | — | 0120-giac-3.js |
| decAgree | 8732 | 1 | — | 0120-giac-3.js |
| curPrecision | 8734 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8738 | 1 | — | 0120-giac-3.js |
| ansBack | 8754 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8771 | 1 | — | 0120-giac-3.js |
| bigGet | 8777 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8780 | 1 | — | 0120-giac-3.js |
| bigTried | 8781 | 1 | — | 0120-giac-3.js |
| hpGet | 8782 | 1 | — | 0120-giac-3.js |
| selUnc | 8786 | 5 | — | 0120-giac-3.js |
| lineUsable | 8792 | 1 | — | 0120-giac-3.js |
| refApprox | 8794 | 7 | — | 0120-giac-3.js |
| refineRefs | 8805 | 36 | — | 0120-giac-3.js |
| askExact | 8851 | 8 | — | 0120-giac-3.js |
| askValue | 8859 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8875 | 23 | — | 0120-giac-3.js |
| knowSure | 8900 | 26 | — | 0120-giac-3.js |
| sureRefs | 8927 | 6 | — | 0120-giac-3.js |
| lineAgain | 8938 | 1 | — | 0120-giac-3.js |
| ungrouped | 8939 | 1 | — | 0120-giac-3.js |
| bigExact | 8940 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8981 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8993 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8999 | 4 | — | 0120-giac-3.js |
| insertResult | 9004 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9042 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9051 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9053 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9059 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9060 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9068 | 1 | — | 0120-giac-3.js |
| renderHistory | 9076 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9115 | 6 | — | 0120-giac-3.js |
| drawOlder | 9121 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9139 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9143 | 12 | — | 0120-giac-3.js |
| historyItem | 9156 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9219 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9245 | 16 | — | 0120-giac-3.js |
| oneItems | 9268 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9269 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9270 | 11 | — | 0120-giac-3.js |
| oneLines | 9281 | 14 | — | 0120-giac-3.js |
| edgeFade | 9297 | 6 | — | 0120-giac-3.js |
| fadeSel | 9307 | 1 | — | 0120-giac-3.js |
| fadesIn | 9308 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9321 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9334 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9365 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9417 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9418 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9426 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9461 | 1 | — | 0120-giac-3.js |
| historyMenu | 9462 | 93 | — | 0120-giac-3.js |
| functionOfX | 9557 | 8 | — | 0120-giac-3.js |
| outerParens | 9566 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9581 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9640 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9650 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9662 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9677 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9682 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9695 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9697 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9710 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9713 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9734 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9740 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9741 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9748 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9778 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9779 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9783 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9801 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9919 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9967 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10156 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10218 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10253 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10274 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11388 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11402 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11405 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11411 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11412 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11429 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11433 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11434 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11446 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11456 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11518 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11558 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11691 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11728 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11735 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11736 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11748 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11749 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11750 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11751 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11757 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11784 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11796 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11803 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11819 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11873 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11915 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11924 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11933 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11942 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11952 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11968 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11976 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11982 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11998 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12002 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12014 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12015 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12017 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12020 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12026 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12039 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12040 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12042 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12049 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12070 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12081 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12092 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12113 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12123 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12133 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12140 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12148 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12149 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12198 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12202 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12212 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12261 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12279 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12280 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12281 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12282 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12285 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12290 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12297 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12300 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12313 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12315 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12326 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12334 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12362 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12364 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12378 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12394 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12427 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12441 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12448 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12449 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12461 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12466 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12628 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12638 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12656 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12665 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12686 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12692 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12713 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12719 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12729 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12744 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12777 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12782 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12821 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12849 | 4 | — | 0150-a-line-of-the.js |
| layers | 12853 | 17 | — | 0150-a-line-of-the.js |
| panel | 12872 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12917 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12992 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13023 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13040 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13091 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13121 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13148 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13153 | 14 | — | 0160-examples.js |
| runStarter | 13167 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13177 | 1 | — | 0160-examples.js |
| useExample | 13319 | 4 | — | 0160-examples.js |
| openExamples | 13323 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13359 | 8 | — | 0170-catalogs.js |
| readCatalog | 13374 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13440 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13448 | 7 | — | 0170-catalogs.js |
| catName | 13496 | 1 | — | 0170-catalogs.js |
| openCatalog | 13666 | 67 | — | 0170-catalogs.js |
| localName | 13738 | 8 | — | 0170-catalogs.js |
| catalogRow | 13746 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13786 | 6 | — | 0170-catalogs.js |
| argSep | 13794 | 1 | — | 0170-catalogs.js |
| syntaxText | 13795 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13806 | 4 | — | 0170-catalogs.js |
| useItem | 13810 | 5 | — | 0170-catalogs.js |
| unitText | 13853 | 5 | — | 0170-catalogs.js |
| loadSugData | 13858 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13865 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13893 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13909 | 15 | — | 0170-catalogs.js |
| unitsIn | 13926 | 14 | — | 0170-catalogs.js |
| unitNote | 13940 | 1 | — | 0170-catalogs.js |
| conversionChips | 13980 | 13 | — | 0170-catalogs.js |
| nameChips | 13995 | 40 | — | 0170-catalogs.js |
| unitCategory | 14036 | 4 | — | 0170-catalogs.js |
| showSuggest | 14040 | 11 | — | 0170-catalogs.js |
| applySuggest | 14052 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14078 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14120 | 62 | — | 0170-catalogs.js |
| argContext | 14188 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14206 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14243 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14275 | 1 | — | 0180-plot.js |
| topParts | 14277 | 12 | — | 0180-plot.js |
| topEquals | 14290 | 9 | — | 0180-plot.js |
| polarText | 14300 | 1 | — | 0180-plot.js |
| lineItems | 14302 | 28 | — | 0180-plot.js |
| equal2dKey | 14334 | 1 | — | 0180-plot.js |
| equal2dFor | 14335 | 9 | — | 0180-plot.js |
| plotItems | 14344 | 7 | — | 0180-plot.js |
| itemDefines | 14354 | 1 | — | 0180-plot.js |
| boxKind | 14369 | 1 | — | 0180-plot.js |
| tRange | 14371 | 1 | — | 0180-plot.js |
| sampleCurve | 14373 | 28 | — | 0180-plot.js |
| marchCells | 14403 | 48 | — | 0180-plot.js |
| gridAxis | 14451 | 1 | — | 0180-plot.js |
| computeImplicit | 14453 | 50 | — | 0180-plot.js |
| implicitWindow | 14504 | 8 | — | 0180-plot.js |
| shownExpr | 14515 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14527 | 1 | — | 0190-sliders.js |
| fkLetters | 14530 | 4 | — | 0190-sliders.js |
| sliderLetters | 14534 | 10 | — | 0190-sliders.js |
| withSliders | 14545 | 4 | — | 0190-sliders.js |
| sliderOf | 14552 | 9 | — | 0190-sliders.js |
| sliderSet | 14561 | 5 | — | 0190-sliders.js |
| sliderValues | 14566 | 5 | — | 0190-sliders.js |
| sliderShown | 14571 | 1 | — | 0190-sliders.js |
| sliderBox | 14574 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14702 | 22 | — | 0190-sliders.js |
| sliderGif | 14726 | 39 | — | 0190-sliders.js |
| frameWithBand | 14766 | 12 | — | 0190-sliders.js |
| closedCurve | 14780 | 6 | — | 0190-sliders.js |
| selfCrossings | 14792 | 35 | — | 0190-sliders.js |
| crossesItself | 14827 | 40 | — | 0190-sliders.js |
| polarCover | 14876 | 42 | — | 0190-sliders.js |
| overlapShare | 14918 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14958 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14989 | 1 | — | 0190-sliders.js |
| curveValue | 14990 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15011 | 23 | — | 0190-sliders.js |
| computeCurves | 15034 | 12 | — | 0190-sliders.js |
| curvesBox | 15047 | 8 | — | 0190-sliders.js |
| drawCurves | 15055 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15075 | 10 | — | 0190-sliders.js |
| openPlot | 15085 | 213 | — | 0190-sliders.js |
| openPlotWith | 15306 | 30 | — | 0190-sliders.js |
| askEngine | 15341 | 4 | — | 0190-sliders.js |
| askNumber | 15350 | 4 | — | 0190-sliders.js |
| askText | 15356 | 1 | — | 0190-sliders.js |
| withoutC | 15360 | 8 | — | 0190-sliders.js |
| applyPending | 15369 | 45 | — | 0190-sliders.js |
| compute | 15414 | 98 | — | 0190-sliders.js |
| autoView | 15512 | 50 | — | 0190-sliders.js |
| ctlRoom | 15563 | 4 | — | 0190-sliders.js |
| withoutRoom | 15568 | 5 | — | 0190-sliders.js |
| gifRoom | 15574 | 5 | — | 0190-sliders.js |
| niceStep | 15579 | 6 | — | 0190-sliders.js |
| fmt | 15586 | 7 | — | 0190-sliders.js |
| gridValues | 15595 | 8 | — | 0190-sliders.js |
| viewOk | 15604 | 4 | — | 0190-sliders.js |
| draw | 15608 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15719 | 27 | — | 0190-sliders.js |
| shortValue | 15748 | 10 | — | 0190-sliders.js |
| zoom | 15758 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15789 | 134 | — | 0190-sliders.js |
| showPoint | 15923 | 22 | — | 0190-sliders.js |
| setItems | 15946 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15978 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16026 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16027 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16032 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16051 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16055 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16056 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16071 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16100 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16114 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16139 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16201 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16207 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16209 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16213 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16225 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16239 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16245 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16254 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16280 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16298 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16322 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16334 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16343 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16346 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16348 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16356 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16376 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16399 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16407 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16409 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16423 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16449 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16451 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16457 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16481 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16501 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16524 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16530 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16537 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16559 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16590 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16596 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16606 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16638 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16658 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16660 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16670 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16688 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16696 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16703 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16720 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16732 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16745 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16747 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16752 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16758 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16759 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16761 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16762 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16769 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16779 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16787 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16839 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16860 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16865 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16873 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16888 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16920 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16989 | 65 | — | 0230-area.js |
| syncAreaBox | 17055 | 8 | — | 0230-area.js |
| setAreaOpen | 17065 | 11 | — | 0230-area.js |
| revToggled | 17078 | 11 | — | 0230-area.js |
| revFailed | 17097 | 6 | — | 0230-area.js |
| revLit | 17103 | 1 | — | 0230-area.js |
| revTo3d | 17104 | 25 | — | 0230-area.js |
| revHint | 17131 | 13 | — | 0230-area.js |
| revReady | 17146 | 7 | — | 0230-area.js |
| buildShapes | 17157 | 27 | — | 0230-area.js |
| buildShapes2d | 17184 | 1 | — | 0230-area.js |
| drawShape2d | 17187 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17199 | 23 | — | 0230-area.js |
| areaG | 17222 | 1 | — | 0230-area.js |
| areaTyped | 17226 | 1 | — | 0230-area.js |
| areaPairChanged | 17227 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17299 | 16 | — | 0230-area.js |
| findCrossings | 17319 | 44 | — | 0230-area.js |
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
| circleSeg | 26105 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26108 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26109 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26115 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26126 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26127 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26140 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26173 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26187 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26207 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26230 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26254 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26274 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26291 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26296 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26302 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26316 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26317 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26334 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26360 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26374 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26398 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26411 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26438 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26982 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26988 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26992 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26993 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26994 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27000 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27019 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27077 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27081 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27087 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27095 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27108 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27313 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27370 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27373 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27376 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27377 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27378 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27404 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27411 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27423 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27432 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27452 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27475 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27481 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27485 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27504 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27542 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27586 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27620 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27622 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27623 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27629 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27631 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27643 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27656 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27668 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27679 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27698 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27711 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27733 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27740 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27752 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27757 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27802 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27830 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27845 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27893 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28141 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28166 | 14 | — | 0380-user-definitions.js |
| noteNames | 28181 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28200 | 8 | — | 0380-user-definitions.js |
| noArgument | 28209 | 1 | — | 0380-user-definitions.js |
| savedForm | 28211 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28216 | 30 | — | 0380-user-definitions.js |
| renameDef | 28250 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28261 | 5 | — | 0380-user-definitions.js |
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
| filterHistory | 28577 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28623 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28644 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28656 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28669 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28682 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28683 | 28 | — | 0400-history-search-selection.js |
| selKey | 28716 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28717 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28741 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28766 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28774 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28803 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28810 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28824 | 15 | — | 0400-history-search-selection.js |
| selMore | 28839 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28912 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28917 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28929 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28930 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28946 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28955 | 24 | — | 0400-history-search-selection.js |

### the wide history (2.4.0, K-4, D-236)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| wideBackBtn | 28989 | 1 | — | 0405-wide-history.js |
| openHistWide | 28997 | 17 | histWide | 0405-wide-history.js |
| closeHistWide | 29015 | 19 | histPinned, histWide | 0405-wide-history.js |
| wideHint | 29035 | 6 | — | 0405-wide-history.js |
| dayNo | 29045 | 1 | — | 0405-wide-history.js |
| dayText | 29046 | 11 | — | 0405-wide-history.js |
| markDays | 29058 | 26 | — | 0405-wide-history.js |
| wideLook | 29086 | 13 | — | 0405-wide-history.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29107 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29121 | 7 | — | 0410-memory-keys.js |
| showMemory | 29128 | 12 | — | 0410-memory-keys.js |
| memOp | 29146 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29166 | 1 | — | 0410-memory-keys.js |
| memRecall | 29175 | 3 | — | 0410-memory-keys.js |
| memAdd | 29180 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29250 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29265 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29282 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29287 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29304 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29314 | 5 | — | 0420-what-is-new.js |
| CARDS | 29321 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29329 | 5 | — | 0420-what-is-new.js |
| closeNews | 29336 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29337 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29381 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29404 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29405 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29408 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29419 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29421 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29449 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29455 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29463 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29468 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29477 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29527 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29529 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29545 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29555 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29565 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29573 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29575 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29596 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29618 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29636 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29645 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29662 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29665 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29671 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29680 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29690 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29701 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29726 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29730 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29737 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29758 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29759 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29773 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29779 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29785 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29800 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29904 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29911 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29939 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29945 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29954 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29961 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29968 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29974 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29979 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29984 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29985 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29986 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29995 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30000 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30011 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30018 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30042 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30045 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 30062 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30093 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30103 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30108 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30111 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30114 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30118 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30129 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30148 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30370 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30387 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30389 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30397 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30401 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30408 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30417 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30424 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30431 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30454 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30455 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30459 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30471 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30485 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30547 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30580 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30667 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30684 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30689 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30695 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30733 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30735 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30737 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30740 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30747 | 1 | — | 0440-everyday-calculations.js |
| grown | 30750 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30752 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30832 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30834 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30874 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30881 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30883 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30884 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30886 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30886 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30888 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30890 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30893 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30897 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30897 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30899 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30900 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30901 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30903 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30905 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30918 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30922 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30923 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30927 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30986 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30996 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31006 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31104 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31178 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31227 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31304 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31348 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31358 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31418 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31425 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31427 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31447 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31448 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31449 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31451 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31454 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31455 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31501 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31516 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31520 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31526 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31532 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31579 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31595 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31597 | 5 | — | 0460-statistics-1.js |
| statNum | 31603 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31618 | 5 | — | 0460-statistics-1.js |
| statVal | 31627 | 4 | — | 0460-statistics-1.js |
| statPlain | 31639 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31650 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31662 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31674 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31687 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31694 | 4 | — | 0460-statistics-1.js |
| statMedian | 31704 | 1 | — | 0460-statistics-1.js |
| statSum | 31708 | 5 | — | 0460-statistics-1.js |
| statOne | 31714 | 17 | — | 0460-statistics-1.js |
| allSame | 31734 | 1 | — | 0460-statistics-1.js |
| statLine | 31737 | 17 | — | 0460-statistics-1.js |
| statR2 | 31756 | 10 | — | 0460-statistics-1.js |
| statModels | 31767 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31884 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31898 | 1 | — | 0460-statistics-1.js |
| notePut | 31899 | 1 | — | 0460-statistics-1.js |
| noteSum | 31900 | 1 | — | 0460-statistics-1.js |
| cellPut | 31903 | 1 | — | 0460-statistics-1.js |
| cellSum | 31904 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31905 | 21 | — | 0460-statistics-1.js |
| slipKey | 31954 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31956 | 155 | — | 0460-statistics-1.js |
| importDecode | 32128 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32146 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32167 | 7 | — | 0460-statistics-1.js |
| importParse | 32175 | 33 | — | 0460-statistics-1.js |
| importFailText | 32208 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32222 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32237 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32313 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32337 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32343 | 2 | — | 0460-statistics-1.js |
| noteWord | 32347 | 1 | — | 0460-statistics-1.js |
| noteUses | 32349 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32363 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33076 | 9 | — | 0470-statistics-2.js |
| DISTS | 33086 | 7 | — | 0470-statistics-2.js |
| distCheck | 33095 | 7 | — | 0470-statistics-2.js |
| distPdf | 33103 | 14 | — | 0470-statistics-2.js |
| distMoments | 33138 | 7 | — | 0470-statistics-2.js |
| distRange | 33145 | 8 | — | 0470-statistics-2.js |
| distExpr | 33159 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33174 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33194 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33237 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33265 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33281 | 8 | — | 0470-statistics-2.js |
| tickNum | 33289 | 1 | — | 0470-statistics-2.js |
| binStep | 33293 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33304 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33306 | 1 | — | 0470-statistics-2.js |
| statsNow | 33312 | 1 | — | 0470-statistics-2.js |
| statsWith | 33319 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33331 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33354 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33368 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34122 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34128 | 5 | — | 0470-statistics-2.js |
| unitKind | 34146 | 1 | — | 0470-statistics-2.js |
| convUnits | 34149 | 1 | — | 0470-statistics-2.js |
| unitShort | 34151 | 1 | — | 0470-statistics-2.js |
| unitName | 34153 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34155 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34156 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34158 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34160 | 4 | — | 0470-statistics-2.js |
| plainText | 34170 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34172 | 6 | — | 0470-statistics-2.js |
| currencySign | 34179 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34186 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34192 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34194 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34197 | 1 | — | 0470-statistics-2.js |
| unitParts | 34199 | 13 | — | 0470-statistics-2.js |
| unitWords | 34213 | 1 | — | 0470-statistics-2.js |
| unitFind | 34215 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34237 | 33 | — | 0470-statistics-2.js |
| openConverter | 34272 | 5 | — | 0470-statistics-2.js |
| convertPane | 34284 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34291 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34753 | 6 | — | 0480-tools-1.js |
| toolTexts | 34764 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34777 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34786 | 4 | — | 0480-tools-1.js |
| toolMoment | 34795 | 1 | — | 0480-tools-1.js |
| toolCopy | 34796 | 1 | — | 0480-tools-1.js |
| toolKeep | 34797 | 1 | — | 0480-tools-1.js |
| toolMemo | 34799 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34800 | 1 | — | 0480-tools-1.js |
| itApi | 34801 | 8 | — | 0480-tools-1.js |
| loadCAD | 34810 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34816 | 4 | — | 0480-tools-1.js |
| cadApi | 34820 | 12 | — | 0480-tools-1.js |
| openCAD | 34832 | 4 | — | 0480-tools-1.js |
| pickCad | 34838 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34863 | 8 | — | 0480-tools-1.js |
| cadArrived | 34871 | 26 | — | 0480-tools-1.js |
| loadAR | 34898 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34901 | 4 | — | 0480-tools-1.js |
| arApi | 34907 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34914 | 3 | — | 0480-tools-1.js |
| loadTech | 34920 | 4 | — | 0480-tools-1.js |
| jsonOf | 34924 | 1 | — | 0480-tools-1.js |
| techApi | 34925 | 23 | — | 0480-tools-1.js |
| openTech | 34948 | 3 | — | 0480-tools-1.js |
| openToolLine | 34952 | 1 | — | 0480-tools-1.js |
| itKindOf | 34957 | 17 | — | 0480-tools-1.js |
| itWork | 34974 | 4 | — | 0480-tools-1.js |
| itPreview | 34979 | 8 | — | 0480-tools-1.js |
| itCommit | 34988 | 13 | — | 0480-tools-1.js |
| updateItBand | 35004 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35020 | 3 | — | 0480-tools-1.js |
| useTool | 35023 | 12 | — | 0480-tools-1.js |
| toolRow | 35035 | 5 | — | 0480-tools-1.js |
| openTools | 35041 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35109 | 2 | — | 0480-tools-1.js |
| PV | 35112 | 23 | — | 0480-tools-1.js |
| PHYS | 35137 | 146 | — | 0480-tools-1.js |
| typedSig | 35285 | 8 | — | 0480-tools-1.js |
| sigRound | 35297 | 17 | — | 0480-tools-1.js |
| unitShow | 35315 | 1 | — | 0480-tools-1.js |
| supNum | 35316 | 1 | — | 0480-tools-1.js |
| unitDim | 35319 | 8 | — | 0480-tools-1.js |
| closedExpr | 35330 | 1 | — | 0480-tools-1.js |
| physValue | 35331 | 16 | — | 0480-tools-1.js |
| physParse | 35348 | 6 | — | 0480-tools-1.js |
| physAsk | 35367 | 1 | — | 0480-tools-1.js |
| physGate | 35369 | 21 | — | 0480-tools-1.js |
| physSolve | 35390 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35442 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35639 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35640 | 1 | — | 0480-tools-1.js |
| prRng | 35643 | 5 | — | 0480-tools-1.js |
| prGcd | 35648 | 1 | — | 0480-tools-1.js |
| prQ | 35649 | 1 | — | 0480-tools-1.js |
| prQtext | 35650 | 1 | — | 0480-tools-1.js |
| prPoly | 35653 | 9 | — | 0480-tools-1.js |
| prMake | 35663 | 75 | — | 0480-tools-1.js |
| prSteps | 35739 | 1 | — | 0480-tools-1.js |
| prAsk | 35740 | 6 | — | 0480-tools-1.js |
| prAnswer | 35747 | 8 | — | 0480-tools-1.js |
| prParts | 35756 | 7 | — | 0480-tools-1.js |
| prJudge | 35764 | 23 | — | 0480-tools-1.js |
| prHint | 35788 | 11 | — | 0480-tools-1.js |
| prRedo | 35799 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35800 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35801 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35805 | 2 | — | 0480-tools-1.js |
| prIsIT | 35807 | 1 | — | 0480-tools-1.js |
| prSub | 35808 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35809 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35810 | 76 | — | 0480-tools-1.js |
| prAskIT | 35886 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35912 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35924 | 18 | — | 0480-tools-1.js |
| prHintIT | 35943 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35971 | 32 | — | 0480-tools-1.js |
| itGoName | 36119 | 6 | — | 0490-tools-2.js |
| itGo | 36125 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36130 | 23 | — | 0490-tools-2.js |
| openITIndex | 36153 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36167 | 13 | — | 0490-tools-2.js |
| prPrint | 36180 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36190 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36300 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36384 | 1 | — | 0490-tools-2.js |
| cardOf | 36393 | 1 | — | 0490-tools-2.js |
| levelName | 36394 | 1 | — | 0490-tools-2.js |
| openLearn | 36395 | 31 | — | 0490-tools-2.js |
| cardGraph | 36427 | 37 | — | 0490-tools-2.js |
| cardExample | 36468 | 18 | — | 0490-tools-2.js |
| cardSection | 36486 | 1 | — | 0490-tools-2.js |
| symLearned | 36503 | 1 | — | 0490-tools-2.js |
| symDictInto | 36504 | 25 | — | 0490-tools-2.js |
| symExample | 36533 | 7 | — | 0490-tools-2.js |
| symSlider | 36541 | 28 | — | 0490-tools-2.js |
| openSymCard | 36570 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36597 | 33 | — | 0490-tools-2.js |
| openCard | 36631 | 35 | — | 0490-tools-2.js |
| autoArgs | 36667 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36668 | 27 | — | 0490-tools-2.js |
| keyWhere | 36699 | 8 | — | 0490-tools-2.js |
| howShown | 36707 | 1 | — | 0490-tools-2.js |
| howGo | 36708 | 1 | — | 0490-tools-2.js |
| howRow | 36709 | 9 | — | 0490-tools-2.js |
| cardForLine | 36719 | 24 | — | 0490-tools-2.js |
| cardKeys | 36744 | 1 | — | 0490-tools-2.js |
| cardHow | 36749 | 7 | — | 0490-tools-2.js |
| lsE | 36757 | 1 | — | 0490-tools-2.js |
| lsS | 36758 | 1 | — | 0490-tools-2.js |
| ownText | 36760 | 1 | — | 0490-tools-2.js |
| lessonFill | 36771 | 10 | — | 0490-tools-2.js |
| prHow | 36783 | 1 | — | 0490-tools-2.js |
| unitSheet | 36786 | 10 | — | 0490-tools-2.js |
| newestLine | 36799 | 1 | — | 0490-tools-2.js |
| openToolId | 36800 | 1 | — | 0490-tools-2.js |
| open3dTry | 36802 | 7 | — | 0490-tools-2.js |
| needLine | 36809 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36810 | 36 | — | 0490-tools-2.js |
| openAppCard | 36846 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36865 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36870 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36878 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36890 | 8 | — | 0500-lists.js |
| openLists | 36898 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36922 | 2 | — | 0510-result-actions.js |
| copyActs | 36924 | 1 | — | 0510-result-actions.js |
| valueSheet | 36925 | 6 | — | 0510-result-actions.js |
| resultSheet | 36939 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36952 | 7 | — | 0510-result-actions.js |
| keepResult | 36967 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36977 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37153 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37361 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37403 | 1 | — | 0520-settings.js |
| updateChips | 37404 | 12 | — | 0520-settings.js |
| fitBar | 37424 | 6 | — | 0520-settings.js |
| fitEntry | 37449 | 28 | — | 0520-settings.js |
| fieldInSight | 37479 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37489 | 10 | — | 0520-settings.js |
| precisionOther | 37500 | 6 | — | 0520-settings.js |
| cycle | 37506 | 7 | — | 0520-settings.js |
| quickNow | 37517 | 1 | — | 0520-settings.js |
| quickSheet | 37518 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37540 | 6 | — | 0520-settings.js |
| saveSettings | 37551 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37569 | 5 | — | 0530-about.js |
| shareApp | 37575 | 6 | — | 0530-about.js |
| sendFeedback | 37583 | 9 | — | 0530-about.js |
| openAbout | 37592 | 53 | — | 0530-about.js |
| loadLicenses | 37646 | 10 | — | 0530-about.js |
| openLicenses | 37656 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37685 | 1 | — | 0540-pro.js |
| proPrompt | 37691 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37728 | 5 | — | 0540-pro.js |
| openTerms | 37736 | 1 | — | 0540-pro.js |
| cautionLine | 37742 | 4 | — | 0540-pro.js |
| joinSentences | 37747 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37752 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37764 | 1 | — | 0540-pro.js |
| PRO_LINE | 37766 | 24 | — | 0540-pro.js |
| PRO_INFO | 37791 | 32 | — | 0540-pro.js |
| proFeatures | 37827 | 7 | — | 0540-pro.js |
| proIco | 37857 | 6 | — | 0540-pro.js |
| freeFeatures | 37864 | 6 | — | 0540-pro.js |
| openPro | 37870 | 7 | — | 0540-pro.js |
| proStrip | 37881 | 18 | — | 0540-pro.js |
| fillPro | 37899 | 78 | — | 0540-pro.js |
| buyPro | 37977 | 4 | — | 0540-pro.js |
| restorePro | 37981 | 5 | — | 0540-pro.js |
| proChanged | 37987 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38003 | 30 | — | 0550-export.js |
| plainNumber | 38038 | 4 | — | 0550-export.js |
| clearHistImport | 38050 | 4 | histImport | 0550-export.js |
| importHistory | 38054 | 6 | histImport | 0550-export.js |
| csvContext | 38075 | 6 | — | 0550-export.js |
| readContext | 38081 | 13 | — | 0550-export.js |
| mapSnapshot | 38094 | 1 | — | 0550-export.js |
| fitFormOk | 38099 | 1 | — | 0550-export.js |
| histArith | 38100 | 1 | — | 0550-export.js |
| histValueOk | 38101 | 1 | — | 0550-export.js |
| saysExact | 38104 | 1 | — | 0550-export.js |
| keptValueOk | 38105 | 1 | — | 0550-export.js |
| histDec | 38113 | 1 | — | 0550-export.js |
| histKindCell | 38121 | 1 | — | 0550-export.js |
| histValueCell | 38129 | 1 | — | 0550-export.js |
| histSolFits | 38132 | 9 | — | 0550-export.js |
| histValueFits | 38144 | 21 | — | 0550-export.js |
| histToolFromFile | 38169 | 15 | — | 0550-export.js |
| exprForm | 38188 | 1 | — | 0550-export.js |
| histKeyExpr | 38189 | 1 | — | 0550-export.js |
| histFromComma | 38191 | 7 | — | 0550-export.js |
| histFromFile | 38202 | 6 | — | 0550-export.js |
| histExprFromFile | 38211 | 4 | — | 0550-export.js |
| histMinute | 38217 | 1 | — | 0550-export.js |
| histFileSame | 38230 | 23 | — | 0550-export.js |
| histAnswerKey | 38256 | 6 | — | 0550-export.js |
| histSameLine | 38265 | 2 | — | 0550-export.js |
| renumberRead | 38271 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38286 | 6 | — | 0550-export.js |
| parseHistoryFile | 38293 | 98 | — | 0550-export.js |
| histCsvKey | 38416 | 1 | — | 0550-export.js |
| readHistoryFile | 38425 | 85 | histPinned | 0550-export.js |
| historyFileText | 38514 | 1 | — | 0550-export.js |
| exportHistory | 38517 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38541 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38546 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38554 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38564 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38570 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38579 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38597 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38627 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38650 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38662 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38673 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38714 | 7 | — | 0570-back-pause.js |
| resetKeys | 38725 | 5 | — | 0570-back-pause.js |
| resetSheet | 38730 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38755 | 12 | — | 0570-back-pause.js |
| undoReady | 38769 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38773 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38775 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38778 | 7 | — | 0570-back-pause.js |
| resetAll | 38785 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38815 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38824 | 23 | — | 0570-back-pause.js |
| defsOf | 38847 | 1 | — | 0570-back-pause.js |
| namesGone | 38849 | 10 | — | 0570-back-pause.js |
| putBackLater | 38862 | 7 | — | 0570-back-pause.js |
| lostSheet | 38871 | 10 | — | 0570-back-pause.js |
| resetUndo | 38881 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38942 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38951 | 4 | — | 0570-back-pause.js |
| plainObj | 38955 | 1 | — | 0570-back-pause.js |
| keptInner | 38957 | 1 | — | 0570-back-pause.js |
| nameOk | 38959 | 1 | — | 0570-back-pause.js |
| textOk | 38960 | 1 | — | 0570-back-pause.js |
| defVarOk | 38961 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38962 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38965 | 2 | — | 0570-back-pause.js |
| backupValue | 38968 | 57 | — | 0570-back-pause.js |
| backupCheck | 39028 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39077 | 4 | — | 0570-back-pause.js |
| utf8Size | 39102 | 10 | — | 0570-back-pause.js |
| megabytes | 39112 | 1 | — | 0570-back-pause.js |
| groupedInt | 39113 | 1 | — | 0570-back-pause.js |
| backupOver | 39115 | 35 | — | 0570-back-pause.js |
| backupData | 39151 | 24 | — | 0570-back-pause.js |
| backupExport | 39175 | 31 | — | 0570-back-pause.js |
| backupSaved | 39207 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39221 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39239 | 13 | — | 0570-back-pause.js |
| backupArrived | 39253 | 7 | — | 0570-back-pause.js |
| backupSheet | 39261 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39291 | 1 | — | 0570-back-pause.js |
| defineEach | 39293 | 13 | — | 0570-back-pause.js |
| backupApply | 39306 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39357 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39358 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39391 | 3 | — | 0580-boot.js |
| activeSkin | 39394 | 1 | — | 0580-boot.js |
| skinFace | 39396 | 6 | — | 0580-boot.js |
| openSettingAt | 39403 | 8 | — | 0580-boot.js |
| openThemes | 39412 | 5 | — | 0580-boot.js |
| closeSkinTip | 39422 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39423 | 21 | skinTip | 0580-boot.js |
| tellBars | 39447 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39457 | 7 | — | 0580-boot.js |
| addKeyHint | 39465 | 4 | — | 0580-boot.js |
| syncKeyHints | 39469 | 6 | — | 0580-boot.js |
| fitKeyHints | 39477 | 13 | — | 0580-boot.js |
| applyTheme | 39491 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39522 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39547 | 18 | — | 0580-boot.js |
| chooseLanguage | 39568 | 5 | — | 0580-boot.js |
| langAutoLabel | 39574 | 5 | — | 0580-boot.js |
| langAutoNote | 39579 | 1 | — | 0580-boot.js |
| setLanguage | 39580 | 27 | — | 0580-boot.js |
| laterScript | 39636 | 23 | — | 0580-boot.js |
| holdTaps | 39661 | 18 | — | 0580-boot.js |
| readKatex | 39680 | 19 | — | 0580-boot.js |
| wordsMoved | 39703 | 7 | — | 0580-boot.js |
| afterStart | 39710 | 1 | — | 0580-boot.js |
| boot | 39711 | 35 | — | 0580-boot.js |
| startEngine | 39748 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39750 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39797 | 7 | — | 0580-boot.js |
