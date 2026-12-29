# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,890、ページの関数の一番上の関数 1,833、共有の変数（let）125。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25078 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33428 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32423 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26498 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6012 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34351 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24822 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27953 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30208 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15145 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37213 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18530 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27168 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23907 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9999 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21213 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35502 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22900 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21985 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18753 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12523 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23699 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32016 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28389 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19317 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35197 | 146 | tools | 0480-tools-1.js |
| revShells | 18009 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18273 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5308 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15849 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12693 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1953 | 10 | 11 | addToolLine, closeHistWide, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret |
| editTarget | 2948 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1774 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11741 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1960 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2453 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28570 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9107 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2915 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28682 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32295 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1957 | 61 | 2 | keepLine, releaseKept |
| histSel | 1934 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1962 | 8 | 2 | liveCell, liveCellOff |
| page | 2244 | 8 | 2 | setPage, settingsChanged |
| histWide | 1934 | 7 | 2 | closeHistWide, openHistWide |
| sugData | 13885 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1936 | 5 | 2 | memAdd, memOp |
| backupTip | 39416 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1934 | 4 | 2 | closeNews, showNews |
| fromBand | 1963 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5934 | 4 | 2 | commit, commitWork |
| stopping | 5934 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| autoFolded | 2033 | 3 | 2 | autoFold, foldKeys |
| skinTip | 39481 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1962 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| livePending | 1961 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3749 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5934 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13206 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13885 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38107 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38721 | 1 | 2 | fileSaved, saveText |
| S | 966 | 81 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3749 | 13 | 1 | tryEngine |
| ansNos | 1792 | 10 | 1 | setAnsNos |
| keysFolded | 2497 | 7 | 1 | foldKeys |
| PRO | 1332 | 6 | 1 | proChanged |
| dualKeys | 2453 | 6 | 1 | applyDualKeys |
| rpnKeys | 2408 | 5 | 1 | buildKeypad |
| histTouching | 1976 | 4 | 1 | histTouchEnd |
| digitsSeen | 29624 | 4 | 1 | digitsMark |
| histQuery | 1934 | 3 | 1 | closeHistSearch |
| histReveal | 1966 | 3 | 1 | revealHistLine |
| pinch | 2093 | 3 | 1 | bindPinch |
| engineName | 37619 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| liveRes | 1961 | 2 | 1 | showPreview |
| progEl | 2625 | 2 | 1 | progBand |
| rpnEl | 2825 | 2 | 1 | rpnPaint |
| previewTimer | 3749 | 2 | 1 | exprChanged |
| busyTimer | 5934 | 2 | 1 | commitWork |
| flashTimer | 6305 | 2 | 1 | flashRecorded |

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
| offerUndo | 2916 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2921 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2939 | 6 | — | 0080-elements-1.js |
| nfOpts | 2949 | 1 | — | 0080-elements-1.js |
| tgt | 2953 | 1 | — | 0080-elements-1.js |
| boxed | 2953 | 1 | — | 0080-elements-1.js |
| targetChanged | 2956 | 1 | — | 0080-elements-1.js |
| boxSelected | 2958 | 1 | — | 0080-elements-1.js |
| stepOver | 2960 | 1 | — | 0080-elements-1.js |
| insert | 2961 | 34 | — | 0080-elements-1.js |
| naturalKey | 3000 | 17 | — | 0080-elements-1.js |
| naturalMove | 3019 | 11 | — | 0080-elements-1.js |
| mlOn | 3038 | 1 | — | 0080-elements-1.js |
| mlSetup | 3049 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3080 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3082 | 1 | — | 0080-elements-1.js |
| mlFromField | 3086 | 22 | — | 0080-elements-1.js |
| mlPlain | 3108 | 5 | — | 0080-elements-1.js |
| mlChanged | 3115 | 9 | — | 0080-elements-1.js |
| mlText | 3124 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3125 | 2 | — | 0080-elements-1.js |
| mlWords | 3128 | 5 | — | 0080-elements-1.js |
| mlInsert | 3134 | 14 | — | 0080-elements-1.js |
| mlAction | 3149 | 8 | — | 0080-elements-1.js |
| action | 3157 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3247 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3366 | 14 | — | 0080-elements-1.js |
| autosize | 3380 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3402 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3409 | 15 | — | 0080-elements-1.js |
| revealX | 3424 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3447 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3482 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3483 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3519 | 1 | — | 0086-key-modes.js |
| kmParen | 3521 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3527 | 5 | — | 0086-key-modes.js |
| kmBuild | 3532 | 12 | — | 0086-key-modes.js |
| firstModes | 3553 | 5 | — | 0086-key-modes.js |
| kmTitle | 3566 | 1 | — | 0086-key-modes.js |
| kmChoose | 3567 | 5 | — | 0086-key-modes.js |
| kmSet | 3572 | 5 | — | 0086-key-modes.js |
| kmSync | 3578 | 23 | — | 0086-key-modes.js |
| kmLeave | 3602 | 1 | — | 0086-key-modes.js |
| focusExpr | 3603 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3617 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3637 | 9 | — | 0090-elements-2.js |
| givenRead | 3653 | 61 | — | 0090-elements-2.js |
| stopped | 3715 | 1 | — | 0090-elements-2.js |
| partOnly | 3717 | 14 | — | 0090-elements-2.js |
| leftOver | 3732 | 4 | — | 0090-elements-2.js |
| normalizeField | 3739 | 7 | — | 0090-elements-2.js |
| draftNow | 3751 | 1 | — | 0090-elements-2.js |
| noteField | 3756 | 9 | — | 0090-elements-2.js |
| stepField | 3765 | 13 | — | 0090-elements-2.js |
| syncTyping | 3817 | 1 | — | 0090-elements-2.js |
| widthsNow | 3822 | 1 | — | 0090-elements-2.js |
| exprChanged | 3825 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3849 | 1 | — | 0090-elements-2.js |
| asRead | 3850 | 1 | — | 0090-elements-2.js |
| treeProblem | 3858 | 28 | — | 0090-elements-2.js |
| isOpen | 3887 | 1 | — | 0090-elements-2.js |
| updateMathView | 3891 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3924 | 9 | — | 0090-elements-2.js |
| mathMarks | 3936 | 9 | — | 0090-elements-2.js |
| naturalSource | 3951 | 8 | — | 0090-elements-2.js |
| revealAt | 3959 | 10 | — | 0090-elements-2.js |
| revealIn | 3970 | 5 | — | 0090-elements-2.js |
| inputNotes | 4021 | 72 | — | 0090-elements-2.js |
| withNotes | 4095 | 10 | — | 0090-elements-2.js |
| previewFor | 4107 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4132 | 9 | — | 0090-elements-2.js |
| previewRefs | 4144 | 9 | — | 0090-elements-2.js |
| stopPreview | 4155 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4156 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4195 | 17 | — | 0090-elements-2.js |
| resultOf | 4214 | 1 | — | 0090-elements-2.js |
| shownText | 4215 | 6 | — | 0090-elements-2.js |
| displayResult | 4221 | 7 | — | 0090-elements-2.js |
| typedAgain | 4232 | 5 | — | 0090-elements-2.js |
| copyResultText | 4237 | 5 | — | 0090-elements-2.js |
| latexOf | 4245 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4279 | 20 | — | 0090-elements-2.js |
| ungroupText | 4301 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4307 | 4 | — | 0090-elements-2.js |
| resultText | 4311 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4322 | 40 | — | 0090-elements-2.js |
| supText | 4375 | 1 | — | 0090-elements-2.js |
| topApprox | 4377 | 13 | — | 0090-elements-2.js |
| answerWords | 4393 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4401 | 1 | — | 0090-elements-2.js |
| solved | 4402 | 1 | — | 0090-elements-2.js |
| resultLines | 4411 | 7 | — | 0090-elements-2.js |
| hasUnits | 4419 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4427 | 7 | — | 0090-elements-2.js |
| numberNodes | 4437 | 41 | — | 0090-elements-2.js |
| plainInto | 4479 | 14 | — | 0090-elements-2.js |
| groupText | 4499 | 14 | — | 0090-elements-2.js |
| mathWords | 4517 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4581 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4612 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4649 | 13 | — | 0090-elements-2.js |
| showResult | 4663 | 9 | — | 0090-elements-2.js |
| nearFit | 4672 | 12 | — | 0090-elements-2.js |
| showOnly | 4684 | 20 | — | 0090-elements-2.js |
| showReply | 4704 | 1 | — | 0090-elements-2.js |
| fitLines | 4707 | 37 | — | 0090-elements-2.js |
| isMathWord | 4747 | 1 | — | 0090-elements-2.js |
| mathResult | 4750 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4965 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4966 | 6 | — | 0090-elements-2.js |
| argName | 5052 | 8 | — | 0090-elements-2.js |
| argNames | 5060 | 1 | — | 0090-elements-2.js |
| kindText | 5061 | 7 | — | 0090-elements-2.js |
| localMessage | 5070 | 16 | — | 0090-elements-2.js |
| sayable | 5094 | 1 | — | 0090-elements-2.js |
| POLE | 5095 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5096 | 1 | — | 0090-elements-2.js |
| typedCall | 5098 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5102 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5113 | 1 | — | 0100-giac-1.js |
| casKind | 5117 | 4 | — | 0100-giac-1.js |
| lateReply | 5121 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5123 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5136 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5137 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5147 | 7 | — | 0100-giac-1.js |
| casHint | 5155 | 13 | — | 0100-giac-1.js |
| casLoad | 5171 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5175 | 9 | — | 0100-giac-1.js |
| casFailText | 5186 | 1 | — | 0100-giac-1.js |
| casPlain | 5193 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5194 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5199 | 6 | — | 0100-giac-1.js |
| casChecks | 5208 | 1 | — | 0100-giac-1.js |
| casSame | 5209 | 1 | — | 0100-giac-1.js |
| casClose | 5209 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5210 | 1 | — | 0100-giac-1.js |
| casCheck | 5210 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5217 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5247 | 21 | — | 0100-giac-1.js |
| casAngled | 5273 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5279 | 16 | — | 0100-giac-1.js |
| casSigned | 5298 | 9 | — | 0100-giac-1.js |
| casTry | 5308 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5456 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5479 | 65 | — | 0100-giac-1.js |
| whyNone | 5545 | 6 | — | 0100-giac-1.js |
| topArgs | 5552 | 10 | — | 0100-giac-1.js |
| orderNote | 5564 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5567 | 1 | — | 0100-giac-1.js |
| engineForm | 5568 | 1 | — | 0100-giac-1.js |
| exactAgain | 5579 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5590 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5628 | 15 | — | 0100-giac-1.js |
| quantityName | 5643 | 1 | — | 0100-giac-1.js |
| dimText | 5645 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5657 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5667 | 11 | — | 0100-giac-1.js |
| targetOf | 5679 | 19 | — | 0100-giac-1.js |
| dimSum | 5699 | 1 | — | 0100-giac-1.js |
| powersOf | 5700 | 1 | — | 0100-giac-1.js |
| sourceOf | 5702 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5721 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5722 | 1 | — | 0100-giac-1.js |
| otherKind | 5723 | 1 | — | 0100-giac-1.js |
| nearKind | 5726 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5784 | 25 | — | 0100-giac-1.js |
| showPreview | 5817 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5829 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5830 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5831 | 39 | — | 0100-giac-1.js |
| inchHint | 5873 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5887 | 1 | — | 0100-giac-1.js |
| symbolNote | 5890 | 21 | — | 0100-giac-1.js |
| inNote | 5912 | 4 | — | 0100-giac-1.js |
| inchNote | 5916 | 10 | — | 0100-giac-1.js |
| cutMessage | 5927 | 6 | — | 0100-giac-1.js |
| STARTING | 5934 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5949 | 1 | — | 0100-giac-1.js |
| fieldStep | 5950 | 1 | — | 0100-giac-1.js |
| later | 5951 | 1 | — | 0100-giac-1.js |
| waits | 5952 | 1 | — | 0100-giac-1.js |
| commit | 5973 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5992 | 5 | — | 0100-giac-1.js |
| unanswered | 5999 | 7 | — | 0100-giac-1.js |
| exactCame | 6009 | 3 | — | 0100-giac-1.js |
| commitWork | 6012 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6297 | 1 | — | 0100-giac-1.js |
| keptStale | 6298 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6302 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6306 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6317 | 11 | — | 0100-giac-1.js |
| keepLine | 6328 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6369 | 20 | — | 0100-giac-1.js |
| releaseKept | 6391 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6423 | 1 | — | 0100-giac-1.js |
| keptCut | 6430 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6481 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6506 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6539 | 16 | — | 0100-giac-1.js |
| definitionKept | 6557 | 23 | — | 0100-giac-1.js |
| definitionMade | 6580 | 11 | — | 0100-giac-1.js |
| setInput | 6591 | 12 | — | 0100-giac-1.js |
| hasAns | 6609 | 1 | — | 0110-giac-2.js |
| ansResolved | 6610 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6631 | 7 | — | 0110-giac-2.js |
| announce | 6663 | 7 | — | 0110-giac-2.js |
| formBoxes | 6696 | 1 | — | 0110-giac-2.js |
| cfRow | 6698 | 1 | — | 0110-giac-2.js |
| cfCol | 6699 | 1 | — | 0110-giac-2.js |
| cfOp | 6700 | 1 | — | 0110-giac-2.js |
| cfBig | 6701 | 1 | — | 0110-giac-2.js |
| cfT | 6702 | 1 | — | 0110-giac-2.js |
| cfLbl | 6703 | 1 | — | 0110-giac-2.js |
| textWidth | 6803 | 1 | — | 0110-giac-2.js |
| cfTeX | 6805 | 1 | — | 0110-giac-2.js |
| renderTeX | 6806 | 4 | — | 0110-giac-2.js |
| scanBox | 6814 | 11 | — | 0110-giac-2.js |
| boxText | 6826 | 5 | — | 0110-giac-2.js |
| asUnknown | 6834 | 5 | — | 0110-giac-2.js |
| formUnknown | 6842 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6844 | 9 | — | 0110-giac-2.js |
| formVar | 6854 | 5 | — | 0110-giac-2.js |
| formValue | 6859 | 10 | — | 0110-giac-2.js |
| eqNames | 6870 | 4 | — | 0110-giac-2.js |
| countEq | 6874 | 1 | — | 0110-giac-2.js |
| formProblems | 6876 | 36 | — | 0110-giac-2.js |
| formMissing | 6913 | 9 | — | 0110-giac-2.js |
| openForm | 6923 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7046 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7108 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7132 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7182 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7186 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7221 | 7 | — | 0110-giac-2.js |
| showCellPos | 7228 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7233 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7262 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7272 | 1 | — | 0110-giac-2.js |
| buildEquations | 7273 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7307 | 2 | — | 0110-giac-2.js |
| removeEquation | 7309 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7320 | 6 | — | 0110-giac-2.js |
| eqSide | 7327 | 5 | — | 0110-giac-2.js |
| solveExpr | 7332 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7346 | 4 | — | 0110-giac-2.js |
| closeForm | 7350 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7362 | 4 | — | 0110-giac-2.js |
| focusBox | 7369 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7378 | 11 | — | 0110-giac-2.js |
| formEnter | 7392 | 17 | — | 0110-giac-2.js |
| formChanged | 7409 | 68 | — | 0110-giac-2.js |
| revealResult | 7481 | 14 | — | 0110-giac-2.js |
| formInsert | 7496 | 17 | — | 0110-giac-2.js |
| formCalculate | 7513 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7546 | 8 | — | 0110-giac-2.js |
| formRestore | 7554 | 8 | — | 0110-giac-2.js |
| formRemember | 7563 | 19 | — | 0110-giac-2.js |
| keepDraft | 7585 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7590 | 5 | — | 0110-giac-2.js |
| formStep | 7596 | 14 | — | 0110-giac-2.js |
| formClear | 7610 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7621 | 23 | — | 0110-giac-2.js |
| matrixCells | 7645 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7655 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7668 | 8 | — | 0110-giac-2.js |
| tableIn | 7685 | 18 | — | 0110-giac-2.js |
| splitRow | 7703 | 1 | — | 0110-giac-2.js |
| pasteValue | 7719 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7727 | 10 | — | 0110-giac-2.js |
| pastedValues | 7738 | 7 | — | 0110-giac-2.js |
| pastedCells | 7746 | 8 | — | 0110-giac-2.js |
| pasteText | 7756 | 6 | — | 0110-giac-2.js |
| clipApi | 7765 | 1 | — | 0110-giac-2.js |
| clipShow | 7768 | 4 | — | 0110-giac-2.js |
| clipLook | 7772 | 8 | — | 0110-giac-2.js |
| clipPaste | 7780 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7793 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7862 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7871 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7900 | 27 | — | 0110-giac-2.js |
| parseBlock | 7928 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7942 | 21 | — | 0110-giac-2.js |
| formPaste | 7963 | 28 | — | 0110-giac-2.js |
| splitTop | 7993 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8004 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8047 | 9 | — | 0110-giac-2.js |
| hasX | 8062 | 1 | — | 0110-giac-2.js |
| r6 | 8063 | 1 | — | 0110-giac-2.js |
| eqVars | 8064 | 4 | — | 0110-giac-2.js |
| formGraphable | 8068 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8088 | 12 | — | 0110-giac-2.js |
| around | 8100 | 1 | — | 0110-giac-2.js |
| pairText | 8102 | 1 | — | 0110-giac-2.js |
| formGraph | 8103 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8187 | 11 | — | 0120-giac-3.js |
| plotSystem | 8199 | 15 | — | 0120-giac-3.js |
| matrixRows | 8225 | 15 | — | 0120-giac-3.js |
| graphRoute | 8240 | 39 | — | 0120-giac-3.js |
| graphOf | 8279 | 23 | — | 0120-giac-3.js |
| graphLabel | 8303 | 2 | — | 0120-giac-3.js |
| plottable | 8310 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8319 | 1 | — | 0120-giac-3.js |
| beforeClose | 8321 | 4 | — | 0120-giac-3.js |
| selectBox | 8327 | 17 | — | 0120-giac-3.js |
| firstPart | 8346 | 1 | — | 0120-giac-3.js |
| referenceParts | 8360 | 1 | — | 0120-giac-3.js |
| referenceText | 8361 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8362 | 1 | — | 0120-giac-3.js |
| lineRefs | 8364 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8365 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8392 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8414 | 1 | — | 0120-giac-3.js |
| asValue | 8417 | 1 | — | 0120-giac-3.js |
| refsPut | 8419 | 23 | — | 0120-giac-3.js |
| putAns | 8448 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8459 | 1 | — | 0120-giac-3.js |
| isOwnName | 8470 | 1 | — | 0120-giac-3.js |
| ansApart | 8471 | 1 | — | 0120-giac-3.js |
| ansFixed | 8472 | 12 | — | 0120-giac-3.js |
| ansNot | 8484 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8498 | 1 | — | 0120-giac-3.js |
| hasConstant | 8531 | 4 | — | 0120-giac-3.js |
| rowValue | 8536 | 9 | — | 0120-giac-3.js |
| wrapValue | 8550 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8553 | 7 | — | 0120-giac-3.js |
| roundHowText | 8561 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8567 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8573 | 1 | — | 0120-giac-3.js |
| sureZeros | 8578 | 6 | — | 0120-giac-3.js |
| endsOf | 8585 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8589 | 1 | — | 0120-giac-3.js |
| farFrom | 8591 | 8 | — | 0120-giac-3.js |
| halfUlp | 8600 | 1 | — | 0120-giac-3.js |
| keptValue | 8608 | 11 | — | 0120-giac-3.js |
| applyUnc | 8621 | 1 | — | 0120-giac-3.js |
| settlePM | 8626 | 1 | — | 0120-giac-3.js |
| settleUnc | 8631 | 24 | — | 0120-giac-3.js |
| pmRight | 8672 | 1 | — | 0120-giac-3.js |
| lossKind | 8673 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8688 | 1 | — | 0120-giac-3.js |
| lossFound | 8692 | 18 | — | 0120-giac-3.js |
| settleLoss | 8712 | 35 | — | 0120-giac-3.js |
| lossPreview | 8749 | 6 | — | 0120-giac-3.js |
| decParts | 8757 | 1 | — | 0120-giac-3.js |
| sigDigits | 8759 | 1 | — | 0120-giac-3.js |
| roundSig | 8761 | 1 | — | 0120-giac-3.js |
| decAgree | 8763 | 1 | — | 0120-giac-3.js |
| curPrecision | 8765 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8769 | 1 | — | 0120-giac-3.js |
| ansBack | 8785 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8802 | 1 | — | 0120-giac-3.js |
| bigGet | 8808 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8811 | 1 | — | 0120-giac-3.js |
| bigTried | 8812 | 1 | — | 0120-giac-3.js |
| hpGet | 8813 | 1 | — | 0120-giac-3.js |
| selUnc | 8817 | 5 | — | 0120-giac-3.js |
| lineUsable | 8823 | 1 | — | 0120-giac-3.js |
| refApprox | 8825 | 7 | — | 0120-giac-3.js |
| refineRefs | 8836 | 36 | — | 0120-giac-3.js |
| askExact | 8882 | 8 | — | 0120-giac-3.js |
| askValue | 8890 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8906 | 23 | — | 0120-giac-3.js |
| knowSure | 8931 | 26 | — | 0120-giac-3.js |
| sureRefs | 8958 | 6 | — | 0120-giac-3.js |
| lineAgain | 8969 | 1 | — | 0120-giac-3.js |
| ungrouped | 8970 | 1 | — | 0120-giac-3.js |
| bigExact | 8971 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9012 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9024 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9030 | 4 | — | 0120-giac-3.js |
| insertResult | 9035 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9074 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9083 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9085 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9091 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9092 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9100 | 1 | — | 0120-giac-3.js |
| renderHistory | 9108 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9147 | 6 | — | 0120-giac-3.js |
| drawOlder | 9153 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9171 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9175 | 12 | — | 0120-giac-3.js |
| historyItem | 9188 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9251 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9277 | 16 | — | 0120-giac-3.js |
| oneItems | 9300 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9301 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9302 | 11 | — | 0120-giac-3.js |
| oneLines | 9313 | 14 | — | 0120-giac-3.js |
| edgeFade | 9329 | 6 | — | 0120-giac-3.js |
| fadeSel | 9339 | 1 | — | 0120-giac-3.js |
| fadesIn | 9340 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9353 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9366 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9397 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9449 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9450 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9458 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9493 | 1 | — | 0120-giac-3.js |
| historyMenu | 9494 | 93 | — | 0120-giac-3.js |
| functionOfX | 9589 | 8 | — | 0120-giac-3.js |
| outerParens | 9598 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9613 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9672 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9682 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9694 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9709 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9714 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9727 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9729 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9742 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9745 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9766 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9772 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9773 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9780 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9810 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9811 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9815 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9833 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9951 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9999 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10190 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10252 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10287 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10308 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11422 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11436 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11439 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11445 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11446 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11463 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11467 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11468 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11480 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11490 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11552 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11592 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11725 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11767 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11774 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11775 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11787 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11788 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11789 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11790 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11796 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11822 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11836 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11843 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11859 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11928 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11970 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11979 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11988 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11997 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12007 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12023 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12031 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12037 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12053 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12058 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12070 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12071 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12073 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12076 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12082 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12095 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12096 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12098 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12105 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12126 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12137 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12148 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12169 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12179 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12189 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12196 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12204 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12205 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12254 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12258 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12268 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12317 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12335 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12336 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12337 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12338 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12341 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12346 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12353 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12356 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12369 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12371 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12382 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12390 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12418 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12420 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12434 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12450 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12484 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12498 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12505 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12506 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12518 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12523 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12685 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12695 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12713 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12722 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12743 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12749 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12770 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12776 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12786 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12801 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12834 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12839 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12878 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12908 | 4 | — | 0150-a-line-of-the.js |
| layers | 12912 | 17 | — | 0150-a-line-of-the.js |
| panel | 12931 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12976 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13051 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13082 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13099 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13150 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13180 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13207 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13212 | 14 | — | 0160-examples.js |
| runStarter | 13226 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13236 | 1 | — | 0160-examples.js |
| useExample | 13378 | 4 | — | 0160-examples.js |
| openExamples | 13382 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13418 | 8 | — | 0170-catalogs.js |
| readCatalog | 13433 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13499 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13507 | 7 | — | 0170-catalogs.js |
| catName | 13555 | 1 | — | 0170-catalogs.js |
| openCatalog | 13725 | 67 | — | 0170-catalogs.js |
| localName | 13797 | 8 | — | 0170-catalogs.js |
| catalogRow | 13805 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13845 | 6 | — | 0170-catalogs.js |
| argSep | 13853 | 1 | — | 0170-catalogs.js |
| syntaxText | 13854 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13865 | 4 | — | 0170-catalogs.js |
| useItem | 13869 | 5 | — | 0170-catalogs.js |
| unitText | 13912 | 5 | — | 0170-catalogs.js |
| loadSugData | 13917 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13924 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13952 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13968 | 15 | — | 0170-catalogs.js |
| unitsIn | 13985 | 14 | — | 0170-catalogs.js |
| unitNote | 13999 | 1 | — | 0170-catalogs.js |
| conversionChips | 14039 | 13 | — | 0170-catalogs.js |
| nameChips | 14054 | 40 | — | 0170-catalogs.js |
| unitCategory | 14095 | 4 | — | 0170-catalogs.js |
| showSuggest | 14099 | 11 | — | 0170-catalogs.js |
| applySuggest | 14111 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14138 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14180 | 62 | — | 0170-catalogs.js |
| argContext | 14248 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14266 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14303 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14335 | 1 | — | 0180-plot.js |
| topParts | 14337 | 12 | — | 0180-plot.js |
| topEquals | 14350 | 9 | — | 0180-plot.js |
| polarText | 14360 | 1 | — | 0180-plot.js |
| lineItems | 14362 | 28 | — | 0180-plot.js |
| equal2dKey | 14394 | 1 | — | 0180-plot.js |
| equal2dFor | 14395 | 9 | — | 0180-plot.js |
| plotItems | 14404 | 7 | — | 0180-plot.js |
| itemDefines | 14414 | 1 | — | 0180-plot.js |
| boxKind | 14429 | 1 | — | 0180-plot.js |
| tRange | 14431 | 1 | — | 0180-plot.js |
| sampleCurve | 14433 | 28 | — | 0180-plot.js |
| marchCells | 14463 | 48 | — | 0180-plot.js |
| gridAxis | 14511 | 1 | — | 0180-plot.js |
| computeImplicit | 14513 | 50 | — | 0180-plot.js |
| implicitWindow | 14564 | 8 | — | 0180-plot.js |
| shownExpr | 14575 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14587 | 1 | — | 0190-sliders.js |
| fkLetters | 14590 | 4 | — | 0190-sliders.js |
| sliderLetters | 14594 | 10 | — | 0190-sliders.js |
| withSliders | 14605 | 4 | — | 0190-sliders.js |
| sliderOf | 14612 | 9 | — | 0190-sliders.js |
| sliderSet | 14621 | 5 | — | 0190-sliders.js |
| sliderValues | 14626 | 5 | — | 0190-sliders.js |
| sliderShown | 14631 | 1 | — | 0190-sliders.js |
| sliderBox | 14634 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14762 | 22 | — | 0190-sliders.js |
| sliderGif | 14786 | 39 | — | 0190-sliders.js |
| frameWithBand | 14826 | 12 | — | 0190-sliders.js |
| closedCurve | 14840 | 6 | — | 0190-sliders.js |
| selfCrossings | 14852 | 35 | — | 0190-sliders.js |
| crossesItself | 14887 | 40 | — | 0190-sliders.js |
| polarCover | 14936 | 42 | — | 0190-sliders.js |
| overlapShare | 14978 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15018 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15049 | 1 | — | 0190-sliders.js |
| curveValue | 15050 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15071 | 23 | — | 0190-sliders.js |
| computeCurves | 15094 | 12 | — | 0190-sliders.js |
| curvesBox | 15107 | 8 | — | 0190-sliders.js |
| drawCurves | 15115 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15135 | 10 | — | 0190-sliders.js |
| openPlot | 15145 | 213 | — | 0190-sliders.js |
| openPlotWith | 15366 | 30 | — | 0190-sliders.js |
| askEngine | 15401 | 4 | — | 0190-sliders.js |
| askNumber | 15410 | 4 | — | 0190-sliders.js |
| askText | 15416 | 1 | — | 0190-sliders.js |
| withoutC | 15420 | 8 | — | 0190-sliders.js |
| applyPending | 15429 | 45 | — | 0190-sliders.js |
| compute | 15474 | 98 | — | 0190-sliders.js |
| autoView | 15572 | 50 | — | 0190-sliders.js |
| ctlRoom | 15623 | 4 | — | 0190-sliders.js |
| withoutRoom | 15628 | 5 | — | 0190-sliders.js |
| gifRoom | 15634 | 5 | — | 0190-sliders.js |
| niceStep | 15639 | 6 | — | 0190-sliders.js |
| fmt | 15646 | 7 | — | 0190-sliders.js |
| gridValues | 15655 | 8 | — | 0190-sliders.js |
| viewOk | 15664 | 4 | — | 0190-sliders.js |
| draw | 15668 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15779 | 27 | — | 0190-sliders.js |
| shortValue | 15808 | 10 | — | 0190-sliders.js |
| zoom | 15818 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15849 | 134 | — | 0190-sliders.js |
| showPoint | 15983 | 22 | — | 0190-sliders.js |
| setItems | 16006 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16038 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16086 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16087 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16092 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16111 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16115 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16116 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16131 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16160 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16174 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16199 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16269 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16273 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16285 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16299 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16305 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16314 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16340 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16358 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16382 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16394 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16403 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16406 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16416 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16436 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16459 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16469 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16483 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16511 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16517 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16539 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16541 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16561 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16584 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16590 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16597 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16619 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16650 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16656 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16666 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16698 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16718 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16720 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16730 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16748 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16756 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16763 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16780 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16792 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16805 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16807 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16812 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16818 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16819 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16821 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16822 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16829 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16839 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16847 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16899 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16920 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16925 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16933 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16948 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16980 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17049 | 65 | — | 0230-area.js |
| syncAreaBox | 17115 | 8 | — | 0230-area.js |
| setAreaOpen | 17125 | 11 | — | 0230-area.js |
| revToggled | 17138 | 11 | — | 0230-area.js |
| revFailed | 17157 | 6 | — | 0230-area.js |
| revLit | 17163 | 1 | — | 0230-area.js |
| revTo3d | 17164 | 25 | — | 0230-area.js |
| revHint | 17191 | 13 | — | 0230-area.js |
| revReady | 17206 | 7 | — | 0230-area.js |
| buildShapes | 17217 | 27 | — | 0230-area.js |
| buildShapes2d | 17244 | 1 | — | 0230-area.js |
| drawShape2d | 17247 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17259 | 23 | — | 0230-area.js |
| areaG | 17282 | 1 | — | 0230-area.js |
| areaTyped | 17286 | 1 | — | 0230-area.js |
| areaPairChanged | 17287 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17359 | 16 | — | 0230-area.js |
| findCrossings | 17379 | 44 | — | 0230-area.js |
| crossingsOver | 17426 | 12 | — | 0230-area.js |
| short | 17439 | 1 | — | 0230-area.js |
| splitRoots | 17441 | 8 | — | 0230-area.js |
| computeArea | 17452 | 12 | — | 0230-area.js |
| areaNotDrawn | 17465 | 10 | — | 0230-area.js |
| areaKey | 17476 | 4 | — | 0230-area.js |
| showAreaMode | 17480 | 7 | — | 0230-area.js |
| setAreaMode | 17487 | 11 | — | 0230-area.js |
| revealArea | 17499 | 9 | — | 0230-area.js |
| computeAreaOnly | 17509 | 95 | — | 0230-area.js |
| seriesY | 17606 | 11 | — | 0230-area.js |
| drawArea | 17617 | 88 | — | 0230-area.js |
| fmtK | 17706 | 5 | — | 0230-area.js |
| revState | 17712 | 4 | — | 0230-area.js |
| revUndoable | 17716 | 12 | — | 0230-area.js |
| revRestore | 17728 | 7 | — | 0230-area.js |
| revOpen | 17736 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17755 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17756 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17758 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17763 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17775 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17778 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17791 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17806 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17855 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17862 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17869 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17880 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17903 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17924 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17938 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17948 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17952 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18007 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18009 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18155 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18182 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18273 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18419 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18451 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18464 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18480 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18481 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18483 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18495 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18508 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18515 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18519 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18530 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18736 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18753 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18919 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18937 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18940 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18964 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18984 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18991 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19016 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19029 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19095 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19208 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19243 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19256 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19286 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19308 | 1 | — | 0260-volume.js |
| shapeTo3d | 19310 | 7 | — | 0260-volume.js |
| buildVolume3d | 19317 | 146 | — | 0260-volume.js |
| volumeAuto | 19465 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19477 | 7 | — | 0260-volume.js |
| drawSphere | 19486 | 26 | — | 0260-volume.js |
| clearVolume | 19513 | 8 | — | 0260-volume.js |
| setVolumeShade | 19523 | 15 | — | 0260-volume.js |
| solidNow | 19546 | 7 | — | 0260-volume.js |
| showSolidValues | 19553 | 17 | — | 0260-volume.js |
| solidRefresh | 19571 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19576 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19583 | 30 | — | 0260-volume.js |
| volumeSetup | 19614 | 10 | — | 0260-volume.js |
| realRegion | 19634 | 10 | — | 0260-volume.js |
| findRealRegion | 19644 | 58 | — | 0260-volume.js |
| signChanges | 19703 | 9 | — | 0260-volume.js |
| polar | 19712 | 1 | — | 0260-volume.js |
| regionExpr | 19715 | 6 | — | 0260-volume.js |
| regionNumeric | 19723 | 10 | — | 0260-volume.js |
| regionDigits | 19734 | 1 | — | 0260-volume.js |
| regionExact | 19740 | 1 | — | 0260-volume.js |
| regionIntegral | 19743 | 8 | — | 0260-volume.js |
| aboutValue | 19752 | 1 | — | 0260-volume.js |
| computeVolume | 19755 | 32 | — | 0260-volume.js |
| encOffer | 19790 | 9 | — | 0260-volume.js |
| computeSurface | 19801 | 71 | — | 0260-volume.js |
| encD | 19895 | 1 | — | 0260-volume.js |
| encGrid | 19897 | 5 | — | 0260-volume.js |
| encParts | 19903 | 22 | — | 0260-volume.js |
| encEdge | 19927 | 14 | — | 0260-volume.js |
| nearSimples | 19942 | 12 | — | 0260-volume.js |
| nearSimple | 19954 | 1 | — | 0260-volume.js |
| shiftSq | 19956 | 1 | — | 0260-volume.js |
| encValues | 19958 | 1 | — | 0260-volume.js |
| encRound | 19960 | 39 | — | 0260-volume.js |
| encRect | 20001 | 33 | — | 0260-volume.js |
| encSum | 20036 | 28 | — | 0260-volume.js |
| encNumeric | 20066 | 6 | — | 0260-volume.js |
| encText | 20073 | 12 | — | 0260-volume.js |
| encExpr | 20087 | 13 | — | 0260-volume.js |
| encIntegral | 20102 | 20 | — | 0260-volume.js |
| encRegion | 20125 | 34 | — | 0260-volume.js |
| computeEnclosed | 20160 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20250 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20251 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20264 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20276 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20297 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20299 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20399 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20472 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20489 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20489 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20491 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20499 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20514 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20522 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20528 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20563 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20573 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20585 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20669 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20675 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20684 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20763 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20765 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20774 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20799 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20830 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20896 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20916 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20929 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20940 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20941 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20947 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21005 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21008 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21010 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21047 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21061 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21062 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21068 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21092 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21101 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21136 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21143 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21146 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21153 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21171 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21178 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21206 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21212 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21213 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21403 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21416 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21466 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21474 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21490 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21524 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21542 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21543 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21550 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21556 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21568 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21573 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21588 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21607 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21628 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21678 | 10 | — | 0290-3d-plot-1.js |
| labText | 21689 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21692 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21693 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21704 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21719 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21724 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21743 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21758 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21787 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21789 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21791 | 1 | — | 0290-3d-plot-1.js |
| digits | 21793 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21803 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21807 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21814 | 29 | — | 0290-3d-plot-1.js |
| digText | 21844 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21853 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21855 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21857 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21861 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21873 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21953 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21962 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21978 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21985 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22158 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22185 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22214 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22235 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22247 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22260 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22273 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22331 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22334 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22363 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22441 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22472 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22513 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22558 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22565 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22571 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22580 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22585 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22591 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22592 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22593 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22597 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22598 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22599 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22607 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22659 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22683 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22740 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22770 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22803 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22827 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22834 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22893 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22900 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23111 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23130 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23173 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23176 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23177 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23179 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23183 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23189 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23304 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23353 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23373 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23508 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23521 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23578 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23699 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23864 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23907 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24108 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24129 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24131 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24142 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24161 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24192 | 1 | — | 0310-3d-plot-3.js |
| pp | 24194 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24197 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24204 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24214 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24221 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24259 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24299 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24307 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24314 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24344 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24346 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24353 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24370 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24384 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24459 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24574 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24644 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24673 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24726 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24751 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24810 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24822 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25074 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25078 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25865 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25878 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25899 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25930 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26150 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26153 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26162 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26163 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26165 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26168 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26169 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26175 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26186 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26187 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26200 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26233 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26247 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26267 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26290 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26314 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26334 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26351 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26356 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26362 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26376 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26377 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26394 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26420 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26434 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26458 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26471 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26498 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27042 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27048 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27052 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27053 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27054 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27060 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27079 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27137 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27141 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27147 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27155 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27168 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27373 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27430 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27433 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27436 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27437 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27438 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27464 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27471 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27483 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27492 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27512 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27535 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27541 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27545 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27564 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27602 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27646 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27680 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27682 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27683 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27689 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27691 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27703 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27716 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27728 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27739 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27758 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27771 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27793 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27800 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27812 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27817 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27862 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27890 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27905 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27953 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28201 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28226 | 14 | — | 0380-user-definitions.js |
| noteNames | 28241 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28260 | 8 | — | 0380-user-definitions.js |
| noArgument | 28269 | 1 | — | 0380-user-definitions.js |
| savedForm | 28271 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28276 | 30 | — | 0380-user-definitions.js |
| renameDef | 28310 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28321 | 5 | — | 0380-user-definitions.js |
| defsNow | 28366 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28372 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28388 | 1 | — | 0380-user-definitions.js |
| openDefs | 28389 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28544 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28552 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28571 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28599 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28610 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28611 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28623 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28630 | 7 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28637 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28683 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28704 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28716 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28729 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28742 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28743 | 28 | — | 0400-history-search-selection.js |
| selKey | 28776 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28777 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28801 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28826 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28834 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28863 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28870 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28884 | 15 | — | 0400-history-search-selection.js |
| selMore | 28899 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28972 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28977 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28989 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28990 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29006 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29015 | 24 | — | 0400-history-search-selection.js |

### the wide history (2.4.0, K-4, D-236)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| wideBackBtn | 29049 | 1 | — | 0405-wide-history.js |
| openHistWide | 29057 | 17 | histWide | 0405-wide-history.js |
| closeHistWide | 29075 | 19 | histPinned, histWide | 0405-wide-history.js |
| wideHint | 29095 | 6 | — | 0405-wide-history.js |
| dayNo | 29105 | 1 | — | 0405-wide-history.js |
| dayText | 29106 | 11 | — | 0405-wide-history.js |
| markDays | 29118 | 26 | — | 0405-wide-history.js |
| wideLook | 29146 | 13 | — | 0405-wide-history.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29167 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29181 | 7 | — | 0410-memory-keys.js |
| showMemory | 29188 | 12 | — | 0410-memory-keys.js |
| memOp | 29206 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29226 | 1 | — | 0410-memory-keys.js |
| memRecall | 29235 | 3 | — | 0410-memory-keys.js |
| memAdd | 29240 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29310 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29325 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29342 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29347 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29364 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29374 | 5 | — | 0420-what-is-new.js |
| CARDS | 29381 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29389 | 5 | — | 0420-what-is-new.js |
| closeNews | 29396 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29397 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29441 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29464 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29465 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29468 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29479 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29481 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29509 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29515 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29523 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29528 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29537 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29587 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29589 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29605 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29615 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29625 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29633 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29635 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29656 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29678 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29696 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29705 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29722 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29725 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29731 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29740 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29750 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29761 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29786 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29790 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29797 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29818 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29819 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29833 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29839 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29845 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29860 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29964 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29971 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29999 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30005 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30014 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30021 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30028 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30034 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30039 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30044 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30045 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30046 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30055 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30060 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30071 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30078 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30102 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30105 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 30122 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30153 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30163 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30168 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30171 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30174 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30178 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30189 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30208 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30430 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30447 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30449 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30457 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30461 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30468 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30477 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30484 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30491 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30514 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30515 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30519 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30531 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30545 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30607 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30640 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30727 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30744 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30749 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30755 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30793 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30795 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30797 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30800 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30807 | 1 | — | 0440-everyday-calculations.js |
| grown | 30810 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30812 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30892 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30894 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30934 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30941 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30943 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30944 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30946 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30946 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30948 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30950 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30960 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30963 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30965 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30978 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30982 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30983 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30987 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31046 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 31056 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31066 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31164 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31238 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31287 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31364 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31408 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31418 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31478 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31485 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31487 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31507 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31508 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31509 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31511 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31514 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31515 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31561 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31576 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31580 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31586 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31592 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31639 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31655 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31657 | 5 | — | 0460-statistics-1.js |
| statNum | 31663 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31678 | 5 | — | 0460-statistics-1.js |
| statVal | 31687 | 4 | — | 0460-statistics-1.js |
| statPlain | 31699 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31710 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31722 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31734 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31747 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31754 | 4 | — | 0460-statistics-1.js |
| statMedian | 31764 | 1 | — | 0460-statistics-1.js |
| statSum | 31768 | 5 | — | 0460-statistics-1.js |
| statOne | 31774 | 17 | — | 0460-statistics-1.js |
| allSame | 31794 | 1 | — | 0460-statistics-1.js |
| statLine | 31797 | 17 | — | 0460-statistics-1.js |
| statR2 | 31816 | 10 | — | 0460-statistics-1.js |
| statModels | 31827 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31944 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31958 | 1 | — | 0460-statistics-1.js |
| notePut | 31959 | 1 | — | 0460-statistics-1.js |
| noteSum | 31960 | 1 | — | 0460-statistics-1.js |
| cellPut | 31963 | 1 | — | 0460-statistics-1.js |
| cellSum | 31964 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31965 | 21 | — | 0460-statistics-1.js |
| slipKey | 32014 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32016 | 155 | — | 0460-statistics-1.js |
| importDecode | 32188 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32206 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32227 | 7 | — | 0460-statistics-1.js |
| importParse | 32235 | 33 | — | 0460-statistics-1.js |
| importFailText | 32268 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32282 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32297 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32373 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32397 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32403 | 2 | — | 0460-statistics-1.js |
| noteWord | 32407 | 1 | — | 0460-statistics-1.js |
| noteUses | 32409 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32423 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33136 | 9 | — | 0470-statistics-2.js |
| DISTS | 33146 | 7 | — | 0470-statistics-2.js |
| distCheck | 33155 | 7 | — | 0470-statistics-2.js |
| distPdf | 33163 | 14 | — | 0470-statistics-2.js |
| distMoments | 33198 | 7 | — | 0470-statistics-2.js |
| distRange | 33205 | 8 | — | 0470-statistics-2.js |
| distExpr | 33219 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33234 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33254 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33297 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33325 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33341 | 8 | — | 0470-statistics-2.js |
| tickNum | 33349 | 1 | — | 0470-statistics-2.js |
| binStep | 33353 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33364 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33366 | 1 | — | 0470-statistics-2.js |
| statsNow | 33372 | 1 | — | 0470-statistics-2.js |
| statsWith | 33379 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33391 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33414 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33428 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34182 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34188 | 5 | — | 0470-statistics-2.js |
| unitKind | 34206 | 1 | — | 0470-statistics-2.js |
| convUnits | 34209 | 1 | — | 0470-statistics-2.js |
| unitShort | 34211 | 1 | — | 0470-statistics-2.js |
| unitName | 34213 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34215 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34216 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34218 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34220 | 4 | — | 0470-statistics-2.js |
| plainText | 34230 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34232 | 6 | — | 0470-statistics-2.js |
| currencySign | 34239 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34246 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34252 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34254 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34257 | 1 | — | 0470-statistics-2.js |
| unitParts | 34259 | 13 | — | 0470-statistics-2.js |
| unitWords | 34273 | 1 | — | 0470-statistics-2.js |
| unitFind | 34275 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34297 | 33 | — | 0470-statistics-2.js |
| openConverter | 34332 | 5 | — | 0470-statistics-2.js |
| convertPane | 34344 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34351 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34813 | 6 | — | 0480-tools-1.js |
| toolTexts | 34824 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34837 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34846 | 4 | — | 0480-tools-1.js |
| toolMoment | 34855 | 1 | — | 0480-tools-1.js |
| toolCopy | 34856 | 1 | — | 0480-tools-1.js |
| toolKeep | 34857 | 1 | — | 0480-tools-1.js |
| toolMemo | 34859 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34860 | 1 | — | 0480-tools-1.js |
| itApi | 34861 | 8 | — | 0480-tools-1.js |
| loadCAD | 34870 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34876 | 4 | — | 0480-tools-1.js |
| cadApi | 34880 | 12 | — | 0480-tools-1.js |
| openCAD | 34892 | 4 | — | 0480-tools-1.js |
| pickCad | 34898 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34923 | 8 | — | 0480-tools-1.js |
| cadArrived | 34931 | 26 | — | 0480-tools-1.js |
| loadAR | 34958 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34961 | 4 | — | 0480-tools-1.js |
| arApi | 34967 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34974 | 3 | — | 0480-tools-1.js |
| loadTech | 34980 | 4 | — | 0480-tools-1.js |
| jsonOf | 34984 | 1 | — | 0480-tools-1.js |
| techApi | 34985 | 23 | — | 0480-tools-1.js |
| openTech | 35008 | 3 | — | 0480-tools-1.js |
| openToolLine | 35012 | 1 | — | 0480-tools-1.js |
| itKindOf | 35017 | 17 | — | 0480-tools-1.js |
| itWork | 35034 | 4 | — | 0480-tools-1.js |
| itPreview | 35039 | 8 | — | 0480-tools-1.js |
| itCommit | 35048 | 13 | — | 0480-tools-1.js |
| updateItBand | 35064 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35080 | 3 | — | 0480-tools-1.js |
| useTool | 35083 | 12 | — | 0480-tools-1.js |
| toolRow | 35095 | 5 | — | 0480-tools-1.js |
| openTools | 35101 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35169 | 2 | — | 0480-tools-1.js |
| PV | 35172 | 23 | — | 0480-tools-1.js |
| PHYS | 35197 | 146 | — | 0480-tools-1.js |
| typedSig | 35345 | 8 | — | 0480-tools-1.js |
| sigRound | 35357 | 17 | — | 0480-tools-1.js |
| unitShow | 35375 | 1 | — | 0480-tools-1.js |
| supNum | 35376 | 1 | — | 0480-tools-1.js |
| unitDim | 35379 | 8 | — | 0480-tools-1.js |
| closedExpr | 35390 | 1 | — | 0480-tools-1.js |
| physValue | 35391 | 16 | — | 0480-tools-1.js |
| physParse | 35408 | 6 | — | 0480-tools-1.js |
| physAsk | 35427 | 1 | — | 0480-tools-1.js |
| physGate | 35429 | 21 | — | 0480-tools-1.js |
| physSolve | 35450 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35502 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35699 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35700 | 1 | — | 0480-tools-1.js |
| prRng | 35703 | 5 | — | 0480-tools-1.js |
| prGcd | 35708 | 1 | — | 0480-tools-1.js |
| prQ | 35709 | 1 | — | 0480-tools-1.js |
| prQtext | 35710 | 1 | — | 0480-tools-1.js |
| prPoly | 35713 | 9 | — | 0480-tools-1.js |
| prMake | 35723 | 75 | — | 0480-tools-1.js |
| prSteps | 35799 | 1 | — | 0480-tools-1.js |
| prAsk | 35800 | 6 | — | 0480-tools-1.js |
| prAnswer | 35807 | 8 | — | 0480-tools-1.js |
| prParts | 35816 | 7 | — | 0480-tools-1.js |
| prJudge | 35824 | 23 | — | 0480-tools-1.js |
| prHint | 35848 | 11 | — | 0480-tools-1.js |
| prRedo | 35859 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35860 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35861 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35865 | 2 | — | 0480-tools-1.js |
| prIsIT | 35867 | 1 | — | 0480-tools-1.js |
| prSub | 35868 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35869 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35870 | 76 | — | 0480-tools-1.js |
| prAskIT | 35946 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35972 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35984 | 18 | — | 0480-tools-1.js |
| prHintIT | 36003 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36031 | 32 | — | 0480-tools-1.js |
| itGoName | 36179 | 6 | — | 0490-tools-2.js |
| itGo | 36185 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36190 | 23 | — | 0490-tools-2.js |
| openITIndex | 36213 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36227 | 13 | — | 0490-tools-2.js |
| prPrint | 36240 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36250 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36360 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36444 | 1 | — | 0490-tools-2.js |
| cardOf | 36453 | 1 | — | 0490-tools-2.js |
| levelName | 36454 | 1 | — | 0490-tools-2.js |
| openLearn | 36455 | 31 | — | 0490-tools-2.js |
| cardGraph | 36487 | 37 | — | 0490-tools-2.js |
| cardExample | 36528 | 18 | — | 0490-tools-2.js |
| cardSection | 36546 | 1 | — | 0490-tools-2.js |
| symLearned | 36563 | 1 | — | 0490-tools-2.js |
| symDictInto | 36564 | 25 | — | 0490-tools-2.js |
| symExample | 36593 | 7 | — | 0490-tools-2.js |
| symSlider | 36601 | 28 | — | 0490-tools-2.js |
| openSymCard | 36630 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36657 | 33 | — | 0490-tools-2.js |
| openCard | 36691 | 35 | — | 0490-tools-2.js |
| autoArgs | 36727 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36728 | 27 | — | 0490-tools-2.js |
| keyWhere | 36759 | 8 | — | 0490-tools-2.js |
| howShown | 36767 | 1 | — | 0490-tools-2.js |
| howGo | 36768 | 1 | — | 0490-tools-2.js |
| howRow | 36769 | 9 | — | 0490-tools-2.js |
| cardForLine | 36779 | 24 | — | 0490-tools-2.js |
| cardKeys | 36804 | 1 | — | 0490-tools-2.js |
| cardHow | 36809 | 7 | — | 0490-tools-2.js |
| lsE | 36817 | 1 | — | 0490-tools-2.js |
| lsS | 36818 | 1 | — | 0490-tools-2.js |
| ownText | 36820 | 1 | — | 0490-tools-2.js |
| lessonFill | 36831 | 10 | — | 0490-tools-2.js |
| prHow | 36843 | 1 | — | 0490-tools-2.js |
| unitSheet | 36846 | 10 | — | 0490-tools-2.js |
| newestLine | 36859 | 1 | — | 0490-tools-2.js |
| openToolId | 36860 | 1 | — | 0490-tools-2.js |
| open3dTry | 36862 | 7 | — | 0490-tools-2.js |
| needLine | 36869 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36870 | 36 | — | 0490-tools-2.js |
| openAppCard | 36906 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36925 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36930 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36938 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36950 | 8 | — | 0500-lists.js |
| openLists | 36958 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36982 | 2 | — | 0510-result-actions.js |
| copyActs | 36984 | 1 | — | 0510-result-actions.js |
| valueSheet | 36985 | 6 | — | 0510-result-actions.js |
| resultSheet | 36999 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37012 | 7 | — | 0510-result-actions.js |
| keepResult | 37027 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37037 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37213 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37421 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37463 | 1 | — | 0520-settings.js |
| updateChips | 37464 | 12 | — | 0520-settings.js |
| fitBar | 37484 | 6 | — | 0520-settings.js |
| fitEntry | 37509 | 28 | — | 0520-settings.js |
| fieldInSight | 37539 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37549 | 10 | — | 0520-settings.js |
| precisionOther | 37560 | 6 | — | 0520-settings.js |
| cycle | 37566 | 7 | — | 0520-settings.js |
| quickNow | 37577 | 1 | — | 0520-settings.js |
| quickSheet | 37578 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37600 | 6 | — | 0520-settings.js |
| saveSettings | 37611 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37629 | 5 | — | 0530-about.js |
| shareApp | 37635 | 6 | — | 0530-about.js |
| sendFeedback | 37643 | 9 | — | 0530-about.js |
| openAbout | 37652 | 53 | — | 0530-about.js |
| loadLicenses | 37706 | 10 | — | 0530-about.js |
| openLicenses | 37716 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37745 | 1 | — | 0540-pro.js |
| proPrompt | 37751 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37788 | 5 | — | 0540-pro.js |
| openTerms | 37796 | 1 | — | 0540-pro.js |
| cautionLine | 37802 | 4 | — | 0540-pro.js |
| joinSentences | 37807 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37812 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37824 | 1 | — | 0540-pro.js |
| PRO_LINE | 37826 | 24 | — | 0540-pro.js |
| PRO_INFO | 37851 | 32 | — | 0540-pro.js |
| proFeatures | 37887 | 7 | — | 0540-pro.js |
| proIco | 37917 | 6 | — | 0540-pro.js |
| freeFeatures | 37924 | 6 | — | 0540-pro.js |
| openPro | 37930 | 7 | — | 0540-pro.js |
| proStrip | 37941 | 18 | — | 0540-pro.js |
| fillPro | 37959 | 78 | — | 0540-pro.js |
| buyPro | 38037 | 4 | — | 0540-pro.js |
| restorePro | 38041 | 5 | — | 0540-pro.js |
| proChanged | 38047 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38063 | 30 | — | 0550-export.js |
| plainNumber | 38098 | 4 | — | 0550-export.js |
| clearHistImport | 38110 | 4 | histImport | 0550-export.js |
| importHistory | 38114 | 6 | histImport | 0550-export.js |
| csvContext | 38135 | 6 | — | 0550-export.js |
| readContext | 38141 | 13 | — | 0550-export.js |
| mapSnapshot | 38154 | 1 | — | 0550-export.js |
| fitFormOk | 38159 | 1 | — | 0550-export.js |
| histArith | 38160 | 1 | — | 0550-export.js |
| histValueOk | 38161 | 1 | — | 0550-export.js |
| saysExact | 38164 | 1 | — | 0550-export.js |
| keptValueOk | 38165 | 1 | — | 0550-export.js |
| histDec | 38173 | 1 | — | 0550-export.js |
| histKindCell | 38181 | 1 | — | 0550-export.js |
| histValueCell | 38189 | 1 | — | 0550-export.js |
| histSolFits | 38192 | 9 | — | 0550-export.js |
| histValueFits | 38204 | 21 | — | 0550-export.js |
| histToolFromFile | 38229 | 15 | — | 0550-export.js |
| exprForm | 38248 | 1 | — | 0550-export.js |
| histKeyExpr | 38249 | 1 | — | 0550-export.js |
| histFromComma | 38251 | 7 | — | 0550-export.js |
| histFromFile | 38262 | 6 | — | 0550-export.js |
| histExprFromFile | 38271 | 4 | — | 0550-export.js |
| histMinute | 38277 | 1 | — | 0550-export.js |
| histFileSame | 38290 | 23 | — | 0550-export.js |
| histAnswerKey | 38316 | 6 | — | 0550-export.js |
| histSameLine | 38325 | 2 | — | 0550-export.js |
| renumberRead | 38331 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38346 | 6 | — | 0550-export.js |
| parseHistoryFile | 38353 | 98 | — | 0550-export.js |
| histCsvKey | 38476 | 1 | — | 0550-export.js |
| readHistoryFile | 38485 | 85 | histPinned | 0550-export.js |
| historyFileText | 38574 | 1 | — | 0550-export.js |
| exportHistory | 38577 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38601 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38606 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38614 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38624 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38630 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38639 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38657 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38687 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38710 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38722 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38733 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38774 | 7 | — | 0570-back-pause.js |
| resetKeys | 38785 | 5 | — | 0570-back-pause.js |
| resetSheet | 38790 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38815 | 12 | — | 0570-back-pause.js |
| undoReady | 38829 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38833 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38835 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38838 | 7 | — | 0570-back-pause.js |
| resetAll | 38845 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38875 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38884 | 23 | — | 0570-back-pause.js |
| defsOf | 38907 | 1 | — | 0570-back-pause.js |
| namesGone | 38909 | 10 | — | 0570-back-pause.js |
| putBackLater | 38922 | 7 | — | 0570-back-pause.js |
| lostSheet | 38931 | 10 | — | 0570-back-pause.js |
| resetUndo | 38941 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39002 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39011 | 4 | — | 0570-back-pause.js |
| plainObj | 39015 | 1 | — | 0570-back-pause.js |
| keptInner | 39017 | 1 | — | 0570-back-pause.js |
| nameOk | 39019 | 1 | — | 0570-back-pause.js |
| textOk | 39020 | 1 | — | 0570-back-pause.js |
| defVarOk | 39021 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39022 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39025 | 2 | — | 0570-back-pause.js |
| backupValue | 39028 | 57 | — | 0570-back-pause.js |
| backupCheck | 39088 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39137 | 4 | — | 0570-back-pause.js |
| utf8Size | 39162 | 10 | — | 0570-back-pause.js |
| megabytes | 39172 | 1 | — | 0570-back-pause.js |
| groupedInt | 39173 | 1 | — | 0570-back-pause.js |
| backupOver | 39175 | 35 | — | 0570-back-pause.js |
| backupData | 39211 | 24 | — | 0570-back-pause.js |
| backupExport | 39235 | 31 | — | 0570-back-pause.js |
| backupSaved | 39267 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39281 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39299 | 13 | — | 0570-back-pause.js |
| backupArrived | 39313 | 7 | — | 0570-back-pause.js |
| backupSheet | 39321 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39351 | 1 | — | 0570-back-pause.js |
| defineEach | 39353 | 13 | — | 0570-back-pause.js |
| backupApply | 39366 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39417 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39418 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39451 | 3 | — | 0580-boot.js |
| activeSkin | 39454 | 1 | — | 0580-boot.js |
| skinFace | 39456 | 6 | — | 0580-boot.js |
| openSettingAt | 39463 | 8 | — | 0580-boot.js |
| openThemes | 39472 | 5 | — | 0580-boot.js |
| closeSkinTip | 39482 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39483 | 21 | skinTip | 0580-boot.js |
| tellBars | 39507 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39517 | 7 | — | 0580-boot.js |
| addKeyHint | 39525 | 4 | — | 0580-boot.js |
| syncKeyHints | 39529 | 6 | — | 0580-boot.js |
| fitKeyHints | 39537 | 13 | — | 0580-boot.js |
| applyTheme | 39551 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39582 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39607 | 19 | — | 0580-boot.js |
| chooseLanguage | 39629 | 5 | — | 0580-boot.js |
| langAutoLabel | 39635 | 5 | — | 0580-boot.js |
| langAutoNote | 39640 | 1 | — | 0580-boot.js |
| setLanguage | 39641 | 27 | — | 0580-boot.js |
| laterScript | 39697 | 23 | — | 0580-boot.js |
| holdTaps | 39722 | 18 | — | 0580-boot.js |
| readKatex | 39741 | 19 | — | 0580-boot.js |
| wordsMoved | 39764 | 7 | — | 0580-boot.js |
| afterStart | 39771 | 1 | — | 0580-boot.js |
| boot | 39772 | 34 | — | 0580-boot.js |
| startEngine | 39808 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39810 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39857 | 7 | — | 0580-boot.js |
