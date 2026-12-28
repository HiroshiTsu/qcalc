# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,680、ページの関数の一番上の関数 1,819、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25033 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33214 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32232 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26453 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5971 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34137 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24777 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27908 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30035 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15103 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37006 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18485 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27123 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23862 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9957 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21168 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35288 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22855 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21940 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18708 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12481 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23654 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31825 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28337 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19272 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34983 | 146 | tools | 0480-tools-1.js |
| revShells | 17964 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18228 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5267 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15807 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12651 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1943 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2938 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1764 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11699 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1950 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2443 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28518 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9065 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2905 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28631 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32104 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1947 | 61 | 2 | keepLine, releaseKept |
| histSel | 1924 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1952 | 8 | 2 | liveCell, liveCellOff |
| page | 2234 | 8 | 2 | setPage, settingsChanged |
| sugData | 13843 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1926 | 5 | 2 | memAdd, memOp |
| backupTip | 39206 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1924 | 4 | 2 | closeNews, showNews |
| fromBand | 1953 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5893 | 4 | 2 | commit, commitWork |
| stopping | 5893 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39271 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1924 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1952 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2023 | 2 | 2 | autoFold, foldKeys |
| refitT | 913 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 999 | 1 | 2 | openSettings, saveSettings |
| livePending | 1951 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3726 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5893 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13164 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13843 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37900 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38514 | 1 | 2 | fileSaved, saveText |
| S | 962 | 81 | 1 | openSettings |
| NF | 1031 | 46 | 1 | applyNumFmt |
| commaMode | 1031 | 30 | 1 | applyNumFmt |
| engineReady | 3726 | 13 | 1 | tryEngine |
| ansNos | 1782 | 10 | 1 | setAnsNos |
| PRO | 1322 | 6 | 1 | proChanged |
| dualKeys | 2443 | 6 | 1 | applyDualKeys |
| keysFolded | 2487 | 6 | 1 | foldKeys |
| rpnKeys | 2398 | 5 | 1 | buildKeypad |
| histTouching | 1966 | 4 | 1 | histTouchEnd |
| digitsSeen | 29451 | 4 | 1 | digitsMark |
| histReveal | 1956 | 3 | 1 | revealHistLine |
| pinch | 2083 | 3 | 1 | bindPinch |
| engineName | 37412 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1951 | 2 | 1 | showPreview |
| progEl | 2615 | 2 | 1 | progBand |
| rpnEl | 2815 | 2 | 1 | rpnPaint |
| previewTimer | 3726 | 2 | 1 | exprChanged |
| busyTimer | 5893 | 2 | 1 | commitWork |
| flashTimer | 6264 | 2 | 1 | flashRecorded |
| iRad | 16218 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 891 | 1 | — | 0040-settings.js |
| clampText | 892 | 1 | — | 0040-settings.js |
| textFactor | 893 | 1 | — | 0040-settings.js |
| textScale | 894 | 1 | — | 0040-settings.js |
| histScale | 895 | 1 | — | 0040-settings.js |
| wrapMode | 903 | 1 | — | 0040-settings.js |
| wrapChars | 904 | 1 | — | 0040-settings.js |
| applyWrap | 905 | 5 | — | 0040-settings.js |
| applyTextSize | 914 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 930 | 5 | refitT | 0040-settings.js |
| setTextFactor | 937 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1013 | 4 | — | 0050-number-format.js |
| localeFormat | 1020 | 11 | — | 0050-number-format.js |
| groupLike | 1038 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1053 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1095 | 14 | — | 0050-number-format.js |
| isDigit | 1109 | 1 | — | 0050-number-format.js |
| dotInComma | 1111 | 1 | — | 0050-number-format.js |
| ungroupDots | 1117 | 5 | — | 0050-number-format.js |
| unApart | 1125 | 1 | — | 0050-number-format.js |
| toInternal | 1126 | 12 | — | 0050-number-format.js |
| basedPoint | 1139 | 1 | — | 0050-number-format.js |
| toDisplay | 1144 | 1 | — | 0050-number-format.js |
| answerDisplay | 1146 | 1 | — | 0050-number-format.js |
| withSigns | 1147 | 7 | — | 0050-number-format.js |
| displayed | 1154 | 8 | — | 0050-number-format.js |
| mathSource | 1179 | 13 | — | 0050-number-format.js |
| commaMath | 1193 | 17 | — | 0050-number-format.js |
| decSign | 1211 | 1 | — | 0050-number-format.js |
| digitSpaces | 1223 | 27 | — | 0050-number-format.js |
| groupedRun | 1253 | 11 | — | 0050-number-format.js |
| barsProblem | 1267 | 5 | — | 0050-number-format.js |
| formatProblem | 1273 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1323 | 8 | — | 0060-pro.js |
| proOffered | 1331 | 1 | — | 0060-pro.js |
| hasPro | 1332 | 1 | — | 0060-pro.js |
| proGate | 1403 | 6 | — | 0060-pro.js |
| maxPrecision | 1409 | 1 | — | 0060-pro.js |
| try3dLeft | 1419 | 4 | — | 0060-pro.js |
| can3d | 1423 | 1 | — | 0060-pro.js |
| may3d | 1425 | 1 | — | 0060-pro.js |
| open3dOk | 1427 | 6 | — | 0060-pro.js |
| startTry3d | 1433 | 6 | — | 0060-pro.js |
| endTry3d | 1440 | 7 | — | 0060-pro.js |
| showTry3d | 1447 | 1 | — | 0060-pro.js |
| trycadLeft | 1452 | 1 | — | 0060-pro.js |
| trycadMark | 1456 | 1 | — | 0060-pro.js |
| trycadWasOn | 1457 | 1 | — | 0060-pro.js |
| cadOk | 1458 | 12 | — | 0060-pro.js |
| endTrycad | 1470 | 6 | — | 0060-pro.js |
| left3d | 1478 | 6 | — | 0060-pro.js |
| reviewApi | 1508 | 4 | — | 0060-pro.js |
| reviewRec | 1512 | 1 | — | 0060-pro.js |
| installTime | 1520 | 6 | — | 0060-pro.js |
| reviewWhy | 1527 | 22 | — | 0060-pro.js |
| reviewMoment | 1550 | 6 | — | 0060-pro.js |
| askReview | 1556 | 6 | — | 0060-pro.js |
| reviewNote | 1562 | 1 | — | 0060-pro.js |
| noteUse | 1568 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1573 | 9 | — | 0060-pro.js |
| reviewDone | 1583 | 7 | — | 0060-pro.js |
| decimalsOnly | 1597 | 1 | — | 0060-pro.js |
| withFraction | 1599 | 1 | — | 0060-pro.js |
| optsFor | 1600 | 4 | — | 0060-pro.js |
| addNotes | 1607 | 4 | — | 0060-pro.js |
| exactBeside | 1614 | 4 | — | 0060-pro.js |
| plainerForms | 1618 | 19 | — | 0060-pro.js |
| engineOpts | 1637 | 7 | — | 0060-pro.js |
| timeLimit | 1669 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1687 | 14 | — | 0070-history.js |
| histLineCheck | 1729 | 16 | — | 0070-history.js |
| validAnsNo | 1745 | 1 | — | 0070-history.js |
| histNoOf | 1763 | 1 | — | 0070-history.js |
| numberLines | 1766 | 6 | histNo | 0070-history.js |
| ansSkip | 1781 | 1 | — | 0070-history.js |
| setAnsNos | 1790 | 4 | ansNos | 0070-history.js |
| ansOf | 1796 | 13 | — | 0070-history.js |
| ansFollowHistory | 1811 | 9 | — | 0070-history.js |
| ansOfNow | 1821 | 7 | — | 0070-history.js |
| keepAsAns | 1830 | 15 | — | 0070-history.js |
| ansAgain | 1845 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1868 | 6 | — | 0070-history.js |
| ansNowAt | 1875 | 6 | — | 0070-history.js |
| toAsk | 1896 | 1 | — | 0070-history.js |
| askUses | 1897 | 16 | — | 0070-history.js |
| saveHistoryNow | 1914 | 1 | — | 0070-history.js |
| trimHistory | 1917 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1977 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1983 | 1 | — | 0080-elements-1.js |
| histUser | 1984 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1985 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2011 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2026 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2037 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2059 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2065 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2084 | 1 | — | 0080-elements-1.js |
| pinchApply | 2087 | 9 | — | 0080-elements-1.js |
| freezeLong | 2100 | 9 | — | 0080-elements-1.js |
| thawLong | 2109 | 1 | — | 0080-elements-1.js |
| bindPinch | 2110 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2220 | 1 | — | 0080-elements-1.js |
| makeKey | 2259 | 46 | — | 0080-elements-1.js |
| bindPress | 2308 | 25 | — | 0080-elements-1.js |
| openVarPop | 2336 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2348 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2354 | 1 | — | 0080-elements-1.js |
| symPage | 2358 | 23 | — | 0080-elements-1.js |
| symFields | 2382 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2399 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2445 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2468 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2469 | 12 | — | 0080-elements-1.js |
| foldKeys | 2488 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2504 | 35 | — | 0080-elements-1.js |
| setPage | 2539 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2552 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2565 | 9 | — | 0080-elements-1.js |
| progOn | 2585 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2586 | 4 | — | 0080-elements-1.js |
| progType | 2591 | 7 | — | 0080-elements-1.js |
| progInt | 2599 | 5 | — | 0080-elements-1.js |
| progParts | 2604 | 11 | — | 0080-elements-1.js |
| progBand | 2616 | 10 | progEl | 0080-elements-1.js |
| progSave | 2626 | 1 | — | 0080-elements-1.js |
| rpnClean | 2642 | 10 | — | 0080-elements-1.js |
| rpnItem | 2653 | 8 | — | 0080-elements-1.js |
| rpnLine | 2662 | 1 | — | 0080-elements-1.js |
| rpnFill | 2664 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2671 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2678 | 1 | — | 0080-elements-1.js |
| rpnSave | 2680 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2681 | 1 | — | 0080-elements-1.js |
| rpnKey | 2685 | 7 | — | 0080-elements-1.js |
| rpnArg | 2695 | 14 | — | 0080-elements-1.js |
| rpnWork | 2712 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2722 | 1 | — | 0080-elements-1.js |
| rpnTake | 2723 | 16 | — | 0080-elements-1.js |
| rpnOp | 2739 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2764 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2775 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2786 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2792 | 7 | — | 0080-elements-1.js |
| rpnShown | 2803 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2816 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2845 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2848 | 6 | — | 0080-elements-1.js |
| progRefresh | 2855 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2860 | 37 | — | 0080-elements-1.js |
| offerUndo | 2906 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2911 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2929 | 6 | — | 0080-elements-1.js |
| nfOpts | 2939 | 1 | — | 0080-elements-1.js |
| tgt | 2943 | 1 | — | 0080-elements-1.js |
| boxed | 2943 | 1 | — | 0080-elements-1.js |
| targetChanged | 2946 | 1 | — | 0080-elements-1.js |
| boxSelected | 2948 | 1 | — | 0080-elements-1.js |
| stepOver | 2950 | 1 | — | 0080-elements-1.js |
| insert | 2951 | 34 | — | 0080-elements-1.js |
| naturalKey | 2990 | 17 | — | 0080-elements-1.js |
| naturalMove | 3009 | 11 | — | 0080-elements-1.js |
| mlOn | 3028 | 1 | — | 0080-elements-1.js |
| mlSetup | 3039 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3070 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3072 | 1 | — | 0080-elements-1.js |
| mlFromField | 3076 | 22 | — | 0080-elements-1.js |
| mlPlain | 3098 | 5 | — | 0080-elements-1.js |
| mlChanged | 3105 | 9 | — | 0080-elements-1.js |
| mlText | 3114 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3115 | 2 | — | 0080-elements-1.js |
| mlWords | 3118 | 5 | — | 0080-elements-1.js |
| mlInsert | 3124 | 14 | — | 0080-elements-1.js |
| mlAction | 3139 | 8 | — | 0080-elements-1.js |
| action | 3147 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3237 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3356 | 14 | — | 0080-elements-1.js |
| autosize | 3370 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3392 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3399 | 15 | — | 0080-elements-1.js |
| revealX | 3414 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3437 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3472 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3473 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3509 | 1 | — | 0086-key-modes.js |
| kmParen | 3511 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3517 | 5 | — | 0086-key-modes.js |
| kmBuild | 3522 | 12 | — | 0086-key-modes.js |
| firstModes | 3535 | 5 | — | 0086-key-modes.js |
| kmTitle | 3548 | 1 | — | 0086-key-modes.js |
| kmChoose | 3549 | 5 | — | 0086-key-modes.js |
| kmSet | 3554 | 4 | — | 0086-key-modes.js |
| kmSync | 3559 | 23 | — | 0086-key-modes.js |
| kmLeave | 3583 | 1 | — | 0086-key-modes.js |
| focusExpr | 3584 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3598 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3618 | 9 | — | 0090-elements-2.js |
| givenExpr | 3634 | 57 | — | 0090-elements-2.js |
| stopped | 3692 | 1 | — | 0090-elements-2.js |
| partOnly | 3694 | 14 | — | 0090-elements-2.js |
| leftOver | 3709 | 4 | — | 0090-elements-2.js |
| normalizeField | 3716 | 7 | — | 0090-elements-2.js |
| draftNow | 3728 | 1 | — | 0090-elements-2.js |
| noteField | 3733 | 9 | — | 0090-elements-2.js |
| stepField | 3742 | 13 | — | 0090-elements-2.js |
| syncTyping | 3794 | 1 | — | 0090-elements-2.js |
| widthsNow | 3798 | 1 | — | 0090-elements-2.js |
| exprChanged | 3801 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3825 | 1 | — | 0090-elements-2.js |
| asRead | 3826 | 1 | — | 0090-elements-2.js |
| treeProblem | 3834 | 28 | — | 0090-elements-2.js |
| isOpen | 3863 | 1 | — | 0090-elements-2.js |
| updateMathView | 3867 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3900 | 9 | — | 0090-elements-2.js |
| mathMarks | 3912 | 9 | — | 0090-elements-2.js |
| naturalSource | 3927 | 8 | — | 0090-elements-2.js |
| revealAt | 3935 | 10 | — | 0090-elements-2.js |
| revealIn | 3946 | 5 | — | 0090-elements-2.js |
| inputNotes | 3997 | 72 | — | 0090-elements-2.js |
| withNotes | 4071 | 10 | — | 0090-elements-2.js |
| previewFor | 4083 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4108 | 9 | — | 0090-elements-2.js |
| previewRefs | 4120 | 9 | — | 0090-elements-2.js |
| stopPreview | 4131 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4132 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4171 | 17 | — | 0090-elements-2.js |
| resultOf | 4190 | 1 | — | 0090-elements-2.js |
| shownText | 4191 | 6 | — | 0090-elements-2.js |
| displayResult | 4197 | 7 | — | 0090-elements-2.js |
| typedAgain | 4208 | 5 | — | 0090-elements-2.js |
| copyResultText | 4213 | 5 | — | 0090-elements-2.js |
| latexOf | 4221 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4255 | 20 | — | 0090-elements-2.js |
| ungroupText | 4277 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4283 | 4 | — | 0090-elements-2.js |
| resultText | 4287 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4298 | 40 | — | 0090-elements-2.js |
| supText | 4351 | 1 | — | 0090-elements-2.js |
| topApprox | 4353 | 13 | — | 0090-elements-2.js |
| answerWords | 4369 | 6 | — | 0090-elements-2.js |
| resultLines | 4376 | 7 | — | 0090-elements-2.js |
| hasUnits | 4384 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4392 | 7 | — | 0090-elements-2.js |
| numberNodes | 4402 | 41 | — | 0090-elements-2.js |
| plainInto | 4444 | 14 | — | 0090-elements-2.js |
| groupText | 4464 | 14 | — | 0090-elements-2.js |
| mathWords | 4482 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4546 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4577 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4614 | 7 | — | 0090-elements-2.js |
| showResult | 4622 | 9 | — | 0090-elements-2.js |
| nearFit | 4631 | 12 | — | 0090-elements-2.js |
| showOnly | 4643 | 20 | — | 0090-elements-2.js |
| showReply | 4663 | 1 | — | 0090-elements-2.js |
| fitLines | 4666 | 37 | — | 0090-elements-2.js |
| isMathWord | 4706 | 1 | — | 0090-elements-2.js |
| mathResult | 4709 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4924 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4925 | 6 | — | 0090-elements-2.js |
| argName | 5011 | 8 | — | 0090-elements-2.js |
| argNames | 5019 | 1 | — | 0090-elements-2.js |
| kindText | 5020 | 7 | — | 0090-elements-2.js |
| localMessage | 5029 | 16 | — | 0090-elements-2.js |
| sayable | 5053 | 1 | — | 0090-elements-2.js |
| POLE | 5054 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5055 | 1 | — | 0090-elements-2.js |
| typedCall | 5057 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5061 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5072 | 1 | — | 0100-giac-1.js |
| casKind | 5076 | 4 | — | 0100-giac-1.js |
| lateReply | 5080 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5082 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5095 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5096 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5106 | 7 | — | 0100-giac-1.js |
| casHint | 5114 | 13 | — | 0100-giac-1.js |
| casLoad | 5130 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5134 | 9 | — | 0100-giac-1.js |
| casFailText | 5145 | 1 | — | 0100-giac-1.js |
| casPlain | 5152 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5153 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5158 | 6 | — | 0100-giac-1.js |
| casChecks | 5167 | 1 | — | 0100-giac-1.js |
| casSame | 5168 | 1 | — | 0100-giac-1.js |
| casClose | 5168 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5169 | 1 | — | 0100-giac-1.js |
| casCheck | 5169 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5176 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5206 | 21 | — | 0100-giac-1.js |
| casAngled | 5232 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5238 | 16 | — | 0100-giac-1.js |
| casSigned | 5257 | 9 | — | 0100-giac-1.js |
| casTry | 5267 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5415 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5438 | 65 | — | 0100-giac-1.js |
| whyNone | 5504 | 6 | — | 0100-giac-1.js |
| topArgs | 5511 | 10 | — | 0100-giac-1.js |
| orderNote | 5523 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5526 | 1 | — | 0100-giac-1.js |
| engineForm | 5527 | 1 | — | 0100-giac-1.js |
| exactAgain | 5538 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5549 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5587 | 15 | — | 0100-giac-1.js |
| quantityName | 5602 | 1 | — | 0100-giac-1.js |
| dimText | 5604 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5616 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5626 | 11 | — | 0100-giac-1.js |
| targetOf | 5638 | 19 | — | 0100-giac-1.js |
| dimSum | 5658 | 1 | — | 0100-giac-1.js |
| powersOf | 5659 | 1 | — | 0100-giac-1.js |
| sourceOf | 5661 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5680 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5681 | 1 | — | 0100-giac-1.js |
| otherKind | 5682 | 1 | — | 0100-giac-1.js |
| nearKind | 5685 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5743 | 25 | — | 0100-giac-1.js |
| showPreview | 5776 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5788 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5789 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5790 | 39 | — | 0100-giac-1.js |
| inchHint | 5832 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5846 | 1 | — | 0100-giac-1.js |
| symbolNote | 5849 | 21 | — | 0100-giac-1.js |
| inNote | 5871 | 4 | — | 0100-giac-1.js |
| inchNote | 5875 | 10 | — | 0100-giac-1.js |
| cutMessage | 5886 | 6 | — | 0100-giac-1.js |
| STARTING | 5893 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5908 | 1 | — | 0100-giac-1.js |
| fieldStep | 5909 | 1 | — | 0100-giac-1.js |
| later | 5910 | 1 | — | 0100-giac-1.js |
| waits | 5911 | 1 | — | 0100-giac-1.js |
| commit | 5932 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5951 | 5 | — | 0100-giac-1.js |
| unanswered | 5958 | 7 | — | 0100-giac-1.js |
| exactCame | 5968 | 3 | — | 0100-giac-1.js |
| commitWork | 5971 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6256 | 1 | — | 0100-giac-1.js |
| keptStale | 6257 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6261 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6265 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6276 | 11 | — | 0100-giac-1.js |
| keepLine | 6287 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6328 | 20 | — | 0100-giac-1.js |
| releaseKept | 6350 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6382 | 1 | — | 0100-giac-1.js |
| keptCut | 6389 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6440 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6465 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6498 | 16 | — | 0100-giac-1.js |
| definitionKept | 6516 | 23 | — | 0100-giac-1.js |
| definitionMade | 6539 | 11 | — | 0100-giac-1.js |
| setInput | 6550 | 12 | — | 0100-giac-1.js |
| hasAns | 6568 | 1 | — | 0110-giac-2.js |
| ansResolved | 6569 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6590 | 7 | — | 0110-giac-2.js |
| announce | 6622 | 7 | — | 0110-giac-2.js |
| formBoxes | 6655 | 1 | — | 0110-giac-2.js |
| cfRow | 6657 | 1 | — | 0110-giac-2.js |
| cfCol | 6658 | 1 | — | 0110-giac-2.js |
| cfOp | 6659 | 1 | — | 0110-giac-2.js |
| cfBig | 6660 | 1 | — | 0110-giac-2.js |
| cfT | 6661 | 1 | — | 0110-giac-2.js |
| cfLbl | 6662 | 1 | — | 0110-giac-2.js |
| textWidth | 6762 | 1 | — | 0110-giac-2.js |
| cfTeX | 6764 | 1 | — | 0110-giac-2.js |
| renderTeX | 6765 | 4 | — | 0110-giac-2.js |
| scanBox | 6773 | 11 | — | 0110-giac-2.js |
| boxText | 6785 | 5 | — | 0110-giac-2.js |
| asUnknown | 6793 | 5 | — | 0110-giac-2.js |
| formUnknown | 6801 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6803 | 9 | — | 0110-giac-2.js |
| formVar | 6813 | 5 | — | 0110-giac-2.js |
| formValue | 6818 | 10 | — | 0110-giac-2.js |
| eqNames | 6829 | 4 | — | 0110-giac-2.js |
| countEq | 6833 | 1 | — | 0110-giac-2.js |
| formProblems | 6835 | 36 | — | 0110-giac-2.js |
| formMissing | 6872 | 9 | — | 0110-giac-2.js |
| openForm | 6882 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7005 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7067 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7091 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7141 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7145 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7180 | 7 | — | 0110-giac-2.js |
| showCellPos | 7187 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7192 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7221 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7231 | 1 | — | 0110-giac-2.js |
| buildEquations | 7232 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7266 | 2 | — | 0110-giac-2.js |
| removeEquation | 7268 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7279 | 6 | — | 0110-giac-2.js |
| eqSide | 7286 | 5 | — | 0110-giac-2.js |
| solveExpr | 7291 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7305 | 4 | — | 0110-giac-2.js |
| closeForm | 7309 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7321 | 4 | — | 0110-giac-2.js |
| focusBox | 7328 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7337 | 11 | — | 0110-giac-2.js |
| formEnter | 7351 | 17 | — | 0110-giac-2.js |
| formChanged | 7368 | 68 | — | 0110-giac-2.js |
| revealResult | 7440 | 14 | — | 0110-giac-2.js |
| formInsert | 7455 | 17 | — | 0110-giac-2.js |
| formCalculate | 7472 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7505 | 8 | — | 0110-giac-2.js |
| formRestore | 7513 | 8 | — | 0110-giac-2.js |
| formRemember | 7522 | 19 | — | 0110-giac-2.js |
| keepDraft | 7544 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7549 | 5 | — | 0110-giac-2.js |
| formStep | 7555 | 14 | — | 0110-giac-2.js |
| formClear | 7569 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7580 | 23 | — | 0110-giac-2.js |
| matrixCells | 7604 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7614 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7627 | 8 | — | 0110-giac-2.js |
| tableIn | 7644 | 18 | — | 0110-giac-2.js |
| splitRow | 7662 | 1 | — | 0110-giac-2.js |
| pasteValue | 7678 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7686 | 10 | — | 0110-giac-2.js |
| pastedValues | 7697 | 7 | — | 0110-giac-2.js |
| pastedCells | 7705 | 8 | — | 0110-giac-2.js |
| pasteText | 7715 | 6 | — | 0110-giac-2.js |
| clipApi | 7724 | 1 | — | 0110-giac-2.js |
| clipShow | 7727 | 4 | — | 0110-giac-2.js |
| clipLook | 7731 | 8 | — | 0110-giac-2.js |
| clipPaste | 7739 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7752 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7821 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7830 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7859 | 27 | — | 0110-giac-2.js |
| parseBlock | 7887 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7901 | 21 | — | 0110-giac-2.js |
| formPaste | 7922 | 28 | — | 0110-giac-2.js |
| splitTop | 7952 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7963 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8006 | 9 | — | 0110-giac-2.js |
| hasX | 8021 | 1 | — | 0110-giac-2.js |
| r6 | 8022 | 1 | — | 0110-giac-2.js |
| eqVars | 8023 | 4 | — | 0110-giac-2.js |
| formGraphable | 8027 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8047 | 12 | — | 0110-giac-2.js |
| around | 8059 | 1 | — | 0110-giac-2.js |
| pairText | 8061 | 1 | — | 0110-giac-2.js |
| formGraph | 8062 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8146 | 11 | — | 0120-giac-3.js |
| plotSystem | 8158 | 15 | — | 0120-giac-3.js |
| matrixRows | 8184 | 15 | — | 0120-giac-3.js |
| graphRoute | 8199 | 39 | — | 0120-giac-3.js |
| graphOf | 8238 | 23 | — | 0120-giac-3.js |
| graphLabel | 8262 | 2 | — | 0120-giac-3.js |
| plottable | 8269 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8278 | 1 | — | 0120-giac-3.js |
| beforeClose | 8280 | 4 | — | 0120-giac-3.js |
| selectBox | 8286 | 17 | — | 0120-giac-3.js |
| firstPart | 8305 | 1 | — | 0120-giac-3.js |
| referenceParts | 8319 | 1 | — | 0120-giac-3.js |
| referenceText | 8320 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8321 | 1 | — | 0120-giac-3.js |
| lineRefs | 8323 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8324 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8351 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8373 | 1 | — | 0120-giac-3.js |
| asValue | 8376 | 1 | — | 0120-giac-3.js |
| refsPut | 8378 | 23 | — | 0120-giac-3.js |
| putAns | 8407 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8418 | 1 | — | 0120-giac-3.js |
| isOwnName | 8429 | 1 | — | 0120-giac-3.js |
| ansApart | 8430 | 1 | — | 0120-giac-3.js |
| ansFixed | 8431 | 12 | — | 0120-giac-3.js |
| ansNot | 8443 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8457 | 1 | — | 0120-giac-3.js |
| hasConstant | 8490 | 4 | — | 0120-giac-3.js |
| rowValue | 8495 | 9 | — | 0120-giac-3.js |
| wrapValue | 8509 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8512 | 7 | — | 0120-giac-3.js |
| roundHowText | 8520 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8526 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8532 | 1 | — | 0120-giac-3.js |
| sureZeros | 8537 | 6 | — | 0120-giac-3.js |
| endsOf | 8544 | 4 | — | 0120-giac-3.js |
| farFrom | 8549 | 8 | — | 0120-giac-3.js |
| halfUlp | 8558 | 1 | — | 0120-giac-3.js |
| keptValue | 8566 | 11 | — | 0120-giac-3.js |
| applyUnc | 8579 | 1 | — | 0120-giac-3.js |
| settlePM | 8584 | 1 | — | 0120-giac-3.js |
| settleUnc | 8589 | 24 | — | 0120-giac-3.js |
| pmRight | 8630 | 1 | — | 0120-giac-3.js |
| lossKind | 8631 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8646 | 1 | — | 0120-giac-3.js |
| lossFound | 8650 | 18 | — | 0120-giac-3.js |
| settleLoss | 8670 | 35 | — | 0120-giac-3.js |
| lossPreview | 8707 | 6 | — | 0120-giac-3.js |
| decParts | 8715 | 1 | — | 0120-giac-3.js |
| sigDigits | 8717 | 1 | — | 0120-giac-3.js |
| roundSig | 8719 | 1 | — | 0120-giac-3.js |
| decAgree | 8721 | 1 | — | 0120-giac-3.js |
| curPrecision | 8723 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8727 | 1 | — | 0120-giac-3.js |
| ansBack | 8743 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8760 | 1 | — | 0120-giac-3.js |
| bigGet | 8766 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8769 | 1 | — | 0120-giac-3.js |
| bigTried | 8770 | 1 | — | 0120-giac-3.js |
| hpGet | 8771 | 1 | — | 0120-giac-3.js |
| selUnc | 8775 | 5 | — | 0120-giac-3.js |
| lineUsable | 8781 | 1 | — | 0120-giac-3.js |
| refApprox | 8783 | 7 | — | 0120-giac-3.js |
| refineRefs | 8794 | 36 | — | 0120-giac-3.js |
| askExact | 8840 | 8 | — | 0120-giac-3.js |
| askValue | 8848 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8864 | 23 | — | 0120-giac-3.js |
| knowSure | 8889 | 26 | — | 0120-giac-3.js |
| sureRefs | 8916 | 6 | — | 0120-giac-3.js |
| lineAgain | 8927 | 1 | — | 0120-giac-3.js |
| ungrouped | 8928 | 1 | — | 0120-giac-3.js |
| bigExact | 8929 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8970 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8982 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8988 | 4 | — | 0120-giac-3.js |
| insertResult | 8993 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9032 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9041 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9043 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9049 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9050 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9058 | 1 | — | 0120-giac-3.js |
| renderHistory | 9066 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9105 | 6 | — | 0120-giac-3.js |
| drawOlder | 9111 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9129 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9133 | 12 | — | 0120-giac-3.js |
| historyItem | 9146 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9209 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9235 | 16 | — | 0120-giac-3.js |
| oneItems | 9258 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9259 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9260 | 11 | — | 0120-giac-3.js |
| oneLines | 9271 | 14 | — | 0120-giac-3.js |
| edgeFade | 9287 | 6 | — | 0120-giac-3.js |
| fadeSel | 9297 | 1 | — | 0120-giac-3.js |
| fadesIn | 9298 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9311 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9324 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9355 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9407 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9408 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9416 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9451 | 1 | — | 0120-giac-3.js |
| historyMenu | 9452 | 93 | — | 0120-giac-3.js |
| functionOfX | 9547 | 8 | — | 0120-giac-3.js |
| outerParens | 9556 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9571 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9630 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9640 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9652 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9667 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9672 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9685 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9687 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9700 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9703 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9724 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9730 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9731 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9738 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9768 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9769 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9773 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9791 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9909 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9957 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10148 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10210 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10245 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10266 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11380 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11394 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11397 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11403 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11404 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11421 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11425 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11426 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11438 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11448 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11510 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11550 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11683 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11725 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11732 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11733 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11745 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11746 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11747 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11748 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11754 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11780 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11794 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11801 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11817 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11886 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11928 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11937 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11946 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11955 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11965 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11981 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11989 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11995 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12011 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12016 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12028 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12029 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12031 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12034 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12040 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12053 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12054 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12056 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12063 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12084 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12095 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12106 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12127 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12137 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12147 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12154 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12162 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12163 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12212 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12216 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12226 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12275 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12293 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12294 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12295 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12296 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12299 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12304 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12311 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12314 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12327 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12329 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12340 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12348 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12376 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12378 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12392 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12408 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12442 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12456 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12463 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12464 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12476 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12481 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12643 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12653 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12671 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12680 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12701 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12707 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12728 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12734 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12744 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12759 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12792 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12797 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12836 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12866 | 4 | — | 0150-a-line-of-the.js |
| layers | 12870 | 17 | — | 0150-a-line-of-the.js |
| panel | 12889 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12934 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13009 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13040 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13057 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13108 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13138 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13165 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13170 | 14 | — | 0160-examples.js |
| runStarter | 13184 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13194 | 1 | — | 0160-examples.js |
| useExample | 13336 | 4 | — | 0160-examples.js |
| openExamples | 13340 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13376 | 8 | — | 0170-catalogs.js |
| readCatalog | 13391 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13457 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13465 | 7 | — | 0170-catalogs.js |
| catName | 13513 | 1 | — | 0170-catalogs.js |
| openCatalog | 13683 | 67 | — | 0170-catalogs.js |
| localName | 13755 | 8 | — | 0170-catalogs.js |
| catalogRow | 13763 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13803 | 6 | — | 0170-catalogs.js |
| argSep | 13811 | 1 | — | 0170-catalogs.js |
| syntaxText | 13812 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13823 | 4 | — | 0170-catalogs.js |
| useItem | 13827 | 5 | — | 0170-catalogs.js |
| unitText | 13870 | 5 | — | 0170-catalogs.js |
| loadSugData | 13875 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13882 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13910 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13926 | 15 | — | 0170-catalogs.js |
| unitsIn | 13943 | 14 | — | 0170-catalogs.js |
| unitNote | 13957 | 1 | — | 0170-catalogs.js |
| conversionChips | 13997 | 13 | — | 0170-catalogs.js |
| nameChips | 14012 | 40 | — | 0170-catalogs.js |
| unitCategory | 14053 | 4 | — | 0170-catalogs.js |
| showSuggest | 14057 | 11 | — | 0170-catalogs.js |
| applySuggest | 14069 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14096 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14138 | 62 | — | 0170-catalogs.js |
| argContext | 14206 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14224 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14261 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14293 | 1 | — | 0180-plot.js |
| topParts | 14295 | 12 | — | 0180-plot.js |
| topEquals | 14308 | 9 | — | 0180-plot.js |
| polarText | 14318 | 1 | — | 0180-plot.js |
| lineItems | 14320 | 28 | — | 0180-plot.js |
| equal2dKey | 14352 | 1 | — | 0180-plot.js |
| equal2dFor | 14353 | 9 | — | 0180-plot.js |
| plotItems | 14362 | 7 | — | 0180-plot.js |
| itemDefines | 14372 | 1 | — | 0180-plot.js |
| boxKind | 14387 | 1 | — | 0180-plot.js |
| tRange | 14389 | 1 | — | 0180-plot.js |
| sampleCurve | 14391 | 28 | — | 0180-plot.js |
| marchCells | 14421 | 48 | — | 0180-plot.js |
| gridAxis | 14469 | 1 | — | 0180-plot.js |
| computeImplicit | 14471 | 50 | — | 0180-plot.js |
| implicitWindow | 14522 | 8 | — | 0180-plot.js |
| shownExpr | 14533 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14545 | 1 | — | 0190-sliders.js |
| fkLetters | 14548 | 4 | — | 0190-sliders.js |
| sliderLetters | 14552 | 10 | — | 0190-sliders.js |
| withSliders | 14563 | 4 | — | 0190-sliders.js |
| sliderOf | 14570 | 9 | — | 0190-sliders.js |
| sliderSet | 14579 | 5 | — | 0190-sliders.js |
| sliderValues | 14584 | 5 | — | 0190-sliders.js |
| sliderShown | 14589 | 1 | — | 0190-sliders.js |
| sliderBox | 14592 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14720 | 22 | — | 0190-sliders.js |
| sliderGif | 14744 | 39 | — | 0190-sliders.js |
| frameWithBand | 14784 | 12 | — | 0190-sliders.js |
| closedCurve | 14798 | 6 | — | 0190-sliders.js |
| selfCrossings | 14810 | 35 | — | 0190-sliders.js |
| crossesItself | 14845 | 40 | — | 0190-sliders.js |
| polarCover | 14894 | 42 | — | 0190-sliders.js |
| overlapShare | 14936 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14976 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15007 | 1 | — | 0190-sliders.js |
| curveValue | 15008 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15029 | 23 | — | 0190-sliders.js |
| computeCurves | 15052 | 12 | — | 0190-sliders.js |
| curvesBox | 15065 | 8 | — | 0190-sliders.js |
| drawCurves | 15073 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15093 | 10 | — | 0190-sliders.js |
| openPlot | 15103 | 213 | — | 0190-sliders.js |
| openPlotWith | 15324 | 30 | — | 0190-sliders.js |
| askEngine | 15359 | 4 | — | 0190-sliders.js |
| askNumber | 15368 | 4 | — | 0190-sliders.js |
| askText | 15374 | 1 | — | 0190-sliders.js |
| withoutC | 15378 | 8 | — | 0190-sliders.js |
| applyPending | 15387 | 45 | — | 0190-sliders.js |
| compute | 15432 | 98 | — | 0190-sliders.js |
| autoView | 15530 | 50 | — | 0190-sliders.js |
| ctlRoom | 15581 | 4 | — | 0190-sliders.js |
| withoutRoom | 15586 | 5 | — | 0190-sliders.js |
| gifRoom | 15592 | 5 | — | 0190-sliders.js |
| niceStep | 15597 | 6 | — | 0190-sliders.js |
| fmt | 15604 | 7 | — | 0190-sliders.js |
| gridValues | 15613 | 8 | — | 0190-sliders.js |
| viewOk | 15622 | 4 | — | 0190-sliders.js |
| draw | 15626 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15737 | 27 | — | 0190-sliders.js |
| shortValue | 15766 | 10 | — | 0190-sliders.js |
| zoom | 15776 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15807 | 134 | — | 0190-sliders.js |
| showPoint | 15941 | 22 | — | 0190-sliders.js |
| setItems | 15964 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15996 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16044 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16045 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16050 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16066 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16070 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16071 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16086 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16115 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16129 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16154 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16216 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16221 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16222 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16224 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16228 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16240 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16254 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16260 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16269 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16295 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16313 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16337 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16349 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16358 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16361 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16363 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16371 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16391 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16414 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16424 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16438 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16466 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16472 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16496 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16516 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16539 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16545 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16552 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16574 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16605 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16611 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16621 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16653 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16673 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16675 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16685 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16703 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16711 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16718 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16735 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16747 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16760 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16762 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16767 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16773 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16774 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16776 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16777 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16784 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16794 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16802 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16854 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16875 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16880 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16888 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16903 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16935 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17004 | 65 | — | 0230-area.js |
| syncAreaBox | 17070 | 8 | — | 0230-area.js |
| setAreaOpen | 17080 | 11 | — | 0230-area.js |
| revToggled | 17093 | 11 | — | 0230-area.js |
| revFailed | 17112 | 6 | — | 0230-area.js |
| revLit | 17118 | 1 | — | 0230-area.js |
| revTo3d | 17119 | 25 | — | 0230-area.js |
| revHint | 17146 | 13 | — | 0230-area.js |
| revReady | 17161 | 7 | — | 0230-area.js |
| buildShapes | 17172 | 27 | — | 0230-area.js |
| buildShapes2d | 17199 | 1 | — | 0230-area.js |
| drawShape2d | 17202 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17214 | 23 | — | 0230-area.js |
| areaG | 17237 | 1 | — | 0230-area.js |
| areaTyped | 17241 | 1 | — | 0230-area.js |
| areaPairChanged | 17242 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17314 | 16 | — | 0230-area.js |
| findCrossings | 17334 | 44 | — | 0230-area.js |
| crossingsOver | 17381 | 12 | — | 0230-area.js |
| short | 17394 | 1 | — | 0230-area.js |
| splitRoots | 17396 | 8 | — | 0230-area.js |
| computeArea | 17407 | 12 | — | 0230-area.js |
| areaNotDrawn | 17420 | 10 | — | 0230-area.js |
| areaKey | 17431 | 4 | — | 0230-area.js |
| showAreaMode | 17435 | 7 | — | 0230-area.js |
| setAreaMode | 17442 | 11 | — | 0230-area.js |
| revealArea | 17454 | 9 | — | 0230-area.js |
| computeAreaOnly | 17464 | 95 | — | 0230-area.js |
| seriesY | 17561 | 11 | — | 0230-area.js |
| drawArea | 17572 | 88 | — | 0230-area.js |
| fmtK | 17661 | 5 | — | 0230-area.js |
| revState | 17667 | 4 | — | 0230-area.js |
| revUndoable | 17671 | 12 | — | 0230-area.js |
| revRestore | 17683 | 7 | — | 0230-area.js |
| revOpen | 17691 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17710 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17711 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17713 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17718 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17730 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17733 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17746 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17761 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17810 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17817 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17824 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17835 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17858 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17879 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17893 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17903 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17907 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17962 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17964 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18110 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18137 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18228 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18374 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18406 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18419 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18435 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18436 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18438 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18450 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18463 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18470 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18474 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18485 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18691 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18708 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18874 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18892 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18895 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18919 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18939 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18946 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18971 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18984 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19050 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19163 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19198 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19211 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19241 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19263 | 1 | — | 0260-volume.js |
| shapeTo3d | 19265 | 7 | — | 0260-volume.js |
| buildVolume3d | 19272 | 146 | — | 0260-volume.js |
| volumeAuto | 19420 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19432 | 7 | — | 0260-volume.js |
| drawSphere | 19441 | 26 | — | 0260-volume.js |
| clearVolume | 19468 | 8 | — | 0260-volume.js |
| setVolumeShade | 19478 | 15 | — | 0260-volume.js |
| solidNow | 19501 | 7 | — | 0260-volume.js |
| showSolidValues | 19508 | 17 | — | 0260-volume.js |
| solidRefresh | 19526 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19531 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19538 | 30 | — | 0260-volume.js |
| volumeSetup | 19569 | 10 | — | 0260-volume.js |
| realRegion | 19589 | 10 | — | 0260-volume.js |
| findRealRegion | 19599 | 58 | — | 0260-volume.js |
| signChanges | 19658 | 9 | — | 0260-volume.js |
| polar | 19667 | 1 | — | 0260-volume.js |
| regionExpr | 19670 | 6 | — | 0260-volume.js |
| regionNumeric | 19678 | 10 | — | 0260-volume.js |
| regionDigits | 19689 | 1 | — | 0260-volume.js |
| regionExact | 19695 | 1 | — | 0260-volume.js |
| regionIntegral | 19698 | 8 | — | 0260-volume.js |
| aboutValue | 19707 | 1 | — | 0260-volume.js |
| computeVolume | 19710 | 32 | — | 0260-volume.js |
| encOffer | 19745 | 9 | — | 0260-volume.js |
| computeSurface | 19756 | 71 | — | 0260-volume.js |
| encD | 19850 | 1 | — | 0260-volume.js |
| encGrid | 19852 | 5 | — | 0260-volume.js |
| encParts | 19858 | 22 | — | 0260-volume.js |
| encEdge | 19882 | 14 | — | 0260-volume.js |
| nearSimples | 19897 | 12 | — | 0260-volume.js |
| nearSimple | 19909 | 1 | — | 0260-volume.js |
| shiftSq | 19911 | 1 | — | 0260-volume.js |
| encValues | 19913 | 1 | — | 0260-volume.js |
| encRound | 19915 | 39 | — | 0260-volume.js |
| encRect | 19956 | 33 | — | 0260-volume.js |
| encSum | 19991 | 28 | — | 0260-volume.js |
| encNumeric | 20021 | 6 | — | 0260-volume.js |
| encText | 20028 | 12 | — | 0260-volume.js |
| encExpr | 20042 | 13 | — | 0260-volume.js |
| encIntegral | 20057 | 20 | — | 0260-volume.js |
| encRegion | 20080 | 34 | — | 0260-volume.js |
| computeEnclosed | 20115 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20205 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20206 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20219 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20231 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20252 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20254 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20354 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20427 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20444 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20444 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20446 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20454 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20469 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20477 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20483 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20518 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20528 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20540 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20624 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20630 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20639 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20720 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20729 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20754 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20785 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20851 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20871 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20884 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20895 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20896 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20902 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20960 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20961 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20961 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20962 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20963 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20964 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20965 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21002 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21017 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21023 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21047 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21056 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21091 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21098 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21101 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21108 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21126 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21133 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21161 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21167 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21168 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21358 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21371 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21421 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21429 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21445 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21479 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21497 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21498 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21505 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21511 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21523 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21528 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21543 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21562 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21583 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21633 | 10 | — | 0290-3d-plot-1.js |
| labText | 21644 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21647 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21648 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21659 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21674 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21679 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21698 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21713 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21742 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21744 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21746 | 1 | — | 0290-3d-plot-1.js |
| digits | 21748 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21758 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21762 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21769 | 29 | — | 0290-3d-plot-1.js |
| digText | 21799 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21808 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21810 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21812 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21816 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21828 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21908 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21917 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21933 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21940 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22113 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22140 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22169 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22190 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22202 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22215 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22228 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22286 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22289 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22318 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22396 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22427 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22468 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22513 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22520 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22526 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22535 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22540 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22546 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22547 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22548 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22552 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22553 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22554 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22562 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22614 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22638 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22695 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22725 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22758 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22782 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22789 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22848 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22855 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23066 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23085 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23128 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23131 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23132 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23134 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23138 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23144 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23259 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23308 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23328 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23463 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23476 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23533 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23654 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23819 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23862 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24063 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24084 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24086 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24097 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24116 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24147 | 1 | — | 0310-3d-plot-3.js |
| pp | 24149 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24152 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24159 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24169 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24176 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24214 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24254 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24262 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24269 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24299 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24301 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24308 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24325 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24339 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24414 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24529 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24599 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24628 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24681 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24706 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24765 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24777 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25029 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25033 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25820 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25833 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25854 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25885 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26105 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26106 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26108 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26117 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26118 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26120 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26123 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26124 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26130 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26141 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26142 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26155 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26188 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26202 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26222 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26245 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26269 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26289 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26306 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26311 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26317 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26331 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26332 | 10 | — | 0330-shapes-area-length-volume.js |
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
| defsNow | 28314 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28320 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28336 | 1 | — | 0380-user-definitions.js |
| openDefs | 28337 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28492 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28500 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28519 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28547 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28557 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28558 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28567 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28578 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28588 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28632 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28653 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28665 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28678 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28691 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28692 | 28 | — | 0400-history-search-selection.js |
| selKey | 28725 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28726 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28750 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28775 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28783 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28812 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28819 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28833 | 15 | — | 0400-history-search-selection.js |
| selMore | 28848 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28921 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28926 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28938 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28939 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28955 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28964 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28994 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29008 | 7 | — | 0410-memory-keys.js |
| showMemory | 29015 | 12 | — | 0410-memory-keys.js |
| memOp | 29033 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29053 | 1 | — | 0410-memory-keys.js |
| memRecall | 29062 | 3 | — | 0410-memory-keys.js |
| memAdd | 29067 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29137 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29152 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29169 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29174 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29191 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29201 | 5 | — | 0420-what-is-new.js |
| CARDS | 29208 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29216 | 5 | — | 0420-what-is-new.js |
| closeNews | 29223 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29224 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29268 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29291 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29292 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29295 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29306 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29308 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29336 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29342 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29350 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29355 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29364 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29414 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29416 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29432 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29442 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29452 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29460 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29462 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29483 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29505 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29523 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29532 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29549 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29552 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29558 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29567 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29577 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29588 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29613 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29617 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29624 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29645 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29646 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29660 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29672 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29687 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29791 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29798 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29826 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29832 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29841 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29848 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29855 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29861 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29866 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29871 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29872 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29873 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29882 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29887 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29898 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29905 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29929 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29932 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29949 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29980 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29990 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29995 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29998 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30001 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30005 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30016 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30035 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30257 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30274 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30276 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30284 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30288 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30295 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30304 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30311 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30318 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30341 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30342 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30346 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30358 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30372 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30434 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30467 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30554 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30567 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30604 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30606 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30608 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30611 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30618 | 1 | — | 0440-everyday-calculations.js |
| grown | 30621 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30623 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30702 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30704 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30743 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30750 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30752 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30753 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30755 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30755 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30757 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30759 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30762 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30766 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30766 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30769 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30770 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30772 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30774 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30787 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30791 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30792 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30796 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30855 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30865 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30875 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30973 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31047 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31096 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31173 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31217 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31227 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31287 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31294 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31296 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31316 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31317 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31318 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31320 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31323 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31324 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31370 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31385 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31389 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31395 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31401 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31448 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31464 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31466 | 5 | — | 0460-statistics-1.js |
| statNum | 31472 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31487 | 5 | — | 0460-statistics-1.js |
| statVal | 31496 | 4 | — | 0460-statistics-1.js |
| statPlain | 31508 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31519 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31531 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31543 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31556 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31563 | 4 | — | 0460-statistics-1.js |
| statMedian | 31573 | 1 | — | 0460-statistics-1.js |
| statSum | 31577 | 5 | — | 0460-statistics-1.js |
| statOne | 31583 | 17 | — | 0460-statistics-1.js |
| allSame | 31603 | 1 | — | 0460-statistics-1.js |
| statLine | 31606 | 17 | — | 0460-statistics-1.js |
| statR2 | 31625 | 10 | — | 0460-statistics-1.js |
| statModels | 31636 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31753 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31767 | 1 | — | 0460-statistics-1.js |
| notePut | 31768 | 1 | — | 0460-statistics-1.js |
| noteSum | 31769 | 1 | — | 0460-statistics-1.js |
| cellPut | 31772 | 1 | — | 0460-statistics-1.js |
| cellSum | 31773 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31774 | 21 | — | 0460-statistics-1.js |
| slipKey | 31823 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31825 | 155 | — | 0460-statistics-1.js |
| importDecode | 31997 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32015 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32036 | 7 | — | 0460-statistics-1.js |
| importParse | 32044 | 33 | — | 0460-statistics-1.js |
| importFailText | 32077 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32091 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32106 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32182 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32206 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32212 | 2 | — | 0460-statistics-1.js |
| noteWord | 32216 | 1 | — | 0460-statistics-1.js |
| noteUses | 32218 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32232 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32922 | 9 | — | 0470-statistics-2.js |
| DISTS | 32932 | 7 | — | 0470-statistics-2.js |
| distCheck | 32941 | 7 | — | 0470-statistics-2.js |
| distPdf | 32949 | 14 | — | 0470-statistics-2.js |
| distMoments | 32984 | 7 | — | 0470-statistics-2.js |
| distRange | 32991 | 8 | — | 0470-statistics-2.js |
| distExpr | 33005 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33020 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33040 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33083 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33111 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33127 | 8 | — | 0470-statistics-2.js |
| tickNum | 33135 | 1 | — | 0470-statistics-2.js |
| binStep | 33139 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33150 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33152 | 1 | — | 0470-statistics-2.js |
| statsNow | 33158 | 1 | — | 0470-statistics-2.js |
| statsWith | 33165 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33177 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33200 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33214 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33968 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33974 | 5 | — | 0470-statistics-2.js |
| unitKind | 33992 | 1 | — | 0470-statistics-2.js |
| convUnits | 33995 | 1 | — | 0470-statistics-2.js |
| unitShort | 33997 | 1 | — | 0470-statistics-2.js |
| unitName | 33999 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34001 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34002 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34004 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34006 | 4 | — | 0470-statistics-2.js |
| plainText | 34016 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34018 | 6 | — | 0470-statistics-2.js |
| currencySign | 34025 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34032 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34038 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34040 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34043 | 1 | — | 0470-statistics-2.js |
| unitParts | 34045 | 13 | — | 0470-statistics-2.js |
| unitWords | 34059 | 1 | — | 0470-statistics-2.js |
| unitFind | 34061 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34083 | 33 | — | 0470-statistics-2.js |
| openConverter | 34118 | 5 | — | 0470-statistics-2.js |
| convertPane | 34130 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34137 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34599 | 6 | — | 0480-tools-1.js |
| toolTexts | 34610 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34623 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34632 | 4 | — | 0480-tools-1.js |
| toolMoment | 34641 | 1 | — | 0480-tools-1.js |
| toolCopy | 34642 | 1 | — | 0480-tools-1.js |
| toolKeep | 34643 | 1 | — | 0480-tools-1.js |
| toolMemo | 34645 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34646 | 1 | — | 0480-tools-1.js |
| itApi | 34647 | 8 | — | 0480-tools-1.js |
| loadCAD | 34656 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34662 | 4 | — | 0480-tools-1.js |
| cadApi | 34666 | 12 | — | 0480-tools-1.js |
| openCAD | 34678 | 4 | — | 0480-tools-1.js |
| pickCad | 34684 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34709 | 8 | — | 0480-tools-1.js |
| cadArrived | 34717 | 26 | — | 0480-tools-1.js |
| loadAR | 34744 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34747 | 4 | — | 0480-tools-1.js |
| arApi | 34753 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34760 | 3 | — | 0480-tools-1.js |
| loadTech | 34766 | 4 | — | 0480-tools-1.js |
| jsonOf | 34770 | 1 | — | 0480-tools-1.js |
| techApi | 34771 | 23 | — | 0480-tools-1.js |
| openTech | 34794 | 3 | — | 0480-tools-1.js |
| openToolLine | 34798 | 1 | — | 0480-tools-1.js |
| itKindOf | 34803 | 17 | — | 0480-tools-1.js |
| itWork | 34820 | 4 | — | 0480-tools-1.js |
| itPreview | 34825 | 8 | — | 0480-tools-1.js |
| itCommit | 34834 | 13 | — | 0480-tools-1.js |
| updateItBand | 34850 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34866 | 3 | — | 0480-tools-1.js |
| useTool | 34869 | 12 | — | 0480-tools-1.js |
| toolRow | 34881 | 5 | — | 0480-tools-1.js |
| openTools | 34887 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34955 | 2 | — | 0480-tools-1.js |
| PV | 34958 | 23 | — | 0480-tools-1.js |
| PHYS | 34983 | 146 | — | 0480-tools-1.js |
| typedSig | 35131 | 8 | — | 0480-tools-1.js |
| sigRound | 35143 | 17 | — | 0480-tools-1.js |
| unitShow | 35161 | 1 | — | 0480-tools-1.js |
| supNum | 35162 | 1 | — | 0480-tools-1.js |
| unitDim | 35165 | 8 | — | 0480-tools-1.js |
| closedExpr | 35176 | 1 | — | 0480-tools-1.js |
| physValue | 35177 | 16 | — | 0480-tools-1.js |
| physParse | 35194 | 6 | — | 0480-tools-1.js |
| physAsk | 35213 | 1 | — | 0480-tools-1.js |
| physGate | 35215 | 21 | — | 0480-tools-1.js |
| physSolve | 35236 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35288 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35485 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35486 | 1 | — | 0480-tools-1.js |
| prRng | 35489 | 5 | — | 0480-tools-1.js |
| prGcd | 35494 | 1 | — | 0480-tools-1.js |
| prQ | 35495 | 1 | — | 0480-tools-1.js |
| prQtext | 35496 | 1 | — | 0480-tools-1.js |
| prPoly | 35499 | 9 | — | 0480-tools-1.js |
| prMake | 35509 | 75 | — | 0480-tools-1.js |
| prSteps | 35585 | 1 | — | 0480-tools-1.js |
| prAsk | 35586 | 6 | — | 0480-tools-1.js |
| prAnswer | 35593 | 8 | — | 0480-tools-1.js |
| prParts | 35602 | 7 | — | 0480-tools-1.js |
| prJudge | 35610 | 23 | — | 0480-tools-1.js |
| prHint | 35634 | 11 | — | 0480-tools-1.js |
| prRedo | 35645 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35646 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35647 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35651 | 2 | — | 0480-tools-1.js |
| prIsIT | 35653 | 1 | — | 0480-tools-1.js |
| prSub | 35654 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35655 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35656 | 76 | — | 0480-tools-1.js |
| prAskIT | 35732 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35758 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35770 | 18 | — | 0480-tools-1.js |
| prHintIT | 35789 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35817 | 32 | — | 0480-tools-1.js |
| itGoName | 35965 | 6 | — | 0490-tools-2.js |
| itGo | 35971 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35976 | 23 | — | 0490-tools-2.js |
| openITIndex | 35999 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36013 | 13 | — | 0490-tools-2.js |
| prPrint | 36026 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36036 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36146 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36230 | 1 | — | 0490-tools-2.js |
| cardOf | 36239 | 1 | — | 0490-tools-2.js |
| levelName | 36240 | 1 | — | 0490-tools-2.js |
| openLearn | 36241 | 31 | — | 0490-tools-2.js |
| cardGraph | 36273 | 37 | — | 0490-tools-2.js |
| cardExample | 36314 | 18 | — | 0490-tools-2.js |
| cardSection | 36332 | 1 | — | 0490-tools-2.js |
| symLearned | 36349 | 1 | — | 0490-tools-2.js |
| symDictInto | 36350 | 25 | — | 0490-tools-2.js |
| symExample | 36379 | 7 | — | 0490-tools-2.js |
| symSlider | 36387 | 28 | — | 0490-tools-2.js |
| openSymCard | 36416 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36443 | 33 | — | 0490-tools-2.js |
| openCard | 36477 | 35 | — | 0490-tools-2.js |
| autoArgs | 36513 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36514 | 27 | — | 0490-tools-2.js |
| keyWhere | 36545 | 8 | — | 0490-tools-2.js |
| howShown | 36553 | 1 | — | 0490-tools-2.js |
| howGo | 36554 | 1 | — | 0490-tools-2.js |
| howRow | 36555 | 9 | — | 0490-tools-2.js |
| cardForLine | 36565 | 24 | — | 0490-tools-2.js |
| cardKeys | 36590 | 1 | — | 0490-tools-2.js |
| cardHow | 36595 | 7 | — | 0490-tools-2.js |
| lsE | 36603 | 1 | — | 0490-tools-2.js |
| lsS | 36604 | 1 | — | 0490-tools-2.js |
| ownText | 36606 | 1 | — | 0490-tools-2.js |
| lessonFill | 36617 | 10 | — | 0490-tools-2.js |
| prHow | 36629 | 1 | — | 0490-tools-2.js |
| unitSheet | 36632 | 10 | — | 0490-tools-2.js |
| newestLine | 36645 | 1 | — | 0490-tools-2.js |
| openToolId | 36646 | 1 | — | 0490-tools-2.js |
| open3dTry | 36655 | 7 | — | 0490-tools-2.js |
| needLine | 36662 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36663 | 36 | — | 0490-tools-2.js |
| openAppCard | 36699 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36718 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36723 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36731 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36743 | 8 | — | 0500-lists.js |
| openLists | 36751 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36775 | 2 | — | 0510-result-actions.js |
| copyActs | 36777 | 1 | — | 0510-result-actions.js |
| valueSheet | 36778 | 6 | — | 0510-result-actions.js |
| resultSheet | 36792 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36805 | 7 | — | 0510-result-actions.js |
| keepResult | 36820 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36830 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37006 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37214 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37256 | 1 | — | 0520-settings.js |
| updateChips | 37257 | 12 | — | 0520-settings.js |
| fitBar | 37277 | 6 | — | 0520-settings.js |
| fitEntry | 37302 | 28 | — | 0520-settings.js |
| fieldInSight | 37332 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37342 | 10 | — | 0520-settings.js |
| precisionOther | 37353 | 6 | — | 0520-settings.js |
| cycle | 37359 | 7 | — | 0520-settings.js |
| quickNow | 37370 | 1 | — | 0520-settings.js |
| quickSheet | 37371 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37393 | 6 | — | 0520-settings.js |
| saveSettings | 37404 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37422 | 5 | — | 0530-about.js |
| shareApp | 37428 | 6 | — | 0530-about.js |
| sendFeedback | 37436 | 9 | — | 0530-about.js |
| openAbout | 37445 | 53 | — | 0530-about.js |
| loadLicenses | 37499 | 10 | — | 0530-about.js |
| openLicenses | 37509 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37538 | 1 | — | 0540-pro.js |
| proPrompt | 37544 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37581 | 5 | — | 0540-pro.js |
| openTerms | 37589 | 1 | — | 0540-pro.js |
| cautionLine | 37595 | 4 | — | 0540-pro.js |
| joinSentences | 37600 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37605 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37617 | 1 | — | 0540-pro.js |
| PRO_LINE | 37619 | 24 | — | 0540-pro.js |
| PRO_INFO | 37644 | 32 | — | 0540-pro.js |
| proFeatures | 37680 | 7 | — | 0540-pro.js |
| proIco | 37710 | 6 | — | 0540-pro.js |
| freeFeatures | 37717 | 6 | — | 0540-pro.js |
| openPro | 37723 | 7 | — | 0540-pro.js |
| proStrip | 37734 | 18 | — | 0540-pro.js |
| fillPro | 37752 | 78 | — | 0540-pro.js |
| buyPro | 37830 | 4 | — | 0540-pro.js |
| restorePro | 37834 | 5 | — | 0540-pro.js |
| proChanged | 37840 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37856 | 30 | — | 0550-export.js |
| plainNumber | 37891 | 4 | — | 0550-export.js |
| clearHistImport | 37903 | 4 | histImport | 0550-export.js |
| importHistory | 37907 | 6 | histImport | 0550-export.js |
| csvContext | 37928 | 6 | — | 0550-export.js |
| readContext | 37934 | 13 | — | 0550-export.js |
| mapSnapshot | 37947 | 1 | — | 0550-export.js |
| fitFormOk | 37952 | 1 | — | 0550-export.js |
| histArith | 37953 | 1 | — | 0550-export.js |
| histValueOk | 37954 | 1 | — | 0550-export.js |
| saysExact | 37957 | 1 | — | 0550-export.js |
| keptValueOk | 37958 | 1 | — | 0550-export.js |
| histDec | 37966 | 1 | — | 0550-export.js |
| histKindCell | 37974 | 1 | — | 0550-export.js |
| histValueCell | 37982 | 1 | — | 0550-export.js |
| histSolFits | 37985 | 9 | — | 0550-export.js |
| histValueFits | 37997 | 21 | — | 0550-export.js |
| histToolFromFile | 38022 | 15 | — | 0550-export.js |
| exprForm | 38041 | 1 | — | 0550-export.js |
| histKeyExpr | 38042 | 1 | — | 0550-export.js |
| histFromComma | 38044 | 7 | — | 0550-export.js |
| histFromFile | 38055 | 6 | — | 0550-export.js |
| histExprFromFile | 38064 | 4 | — | 0550-export.js |
| histMinute | 38070 | 1 | — | 0550-export.js |
| histFileSame | 38083 | 23 | — | 0550-export.js |
| histAnswerKey | 38109 | 6 | — | 0550-export.js |
| histSameLine | 38118 | 2 | — | 0550-export.js |
| renumberRead | 38124 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38139 | 6 | — | 0550-export.js |
| parseHistoryFile | 38146 | 98 | — | 0550-export.js |
| histCsvKey | 38269 | 1 | — | 0550-export.js |
| readHistoryFile | 38278 | 85 | histPinned | 0550-export.js |
| historyFileText | 38367 | 1 | — | 0550-export.js |
| exportHistory | 38370 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38394 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38399 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38407 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38417 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38423 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38432 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38450 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38480 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38503 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38515 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38526 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38564 | 7 | — | 0570-back-pause.js |
| resetKeys | 38575 | 5 | — | 0570-back-pause.js |
| resetSheet | 38580 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38605 | 12 | — | 0570-back-pause.js |
| undoReady | 38619 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38623 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38625 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38628 | 7 | — | 0570-back-pause.js |
| resetAll | 38635 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38665 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38674 | 23 | — | 0570-back-pause.js |
| defsOf | 38697 | 1 | — | 0570-back-pause.js |
| namesGone | 38699 | 10 | — | 0570-back-pause.js |
| putBackLater | 38712 | 7 | — | 0570-back-pause.js |
| lostSheet | 38721 | 10 | — | 0570-back-pause.js |
| resetUndo | 38731 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38792 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38801 | 4 | — | 0570-back-pause.js |
| plainObj | 38805 | 1 | — | 0570-back-pause.js |
| keptInner | 38807 | 1 | — | 0570-back-pause.js |
| nameOk | 38809 | 1 | — | 0570-back-pause.js |
| textOk | 38810 | 1 | — | 0570-back-pause.js |
| defVarOk | 38811 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38812 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38815 | 2 | — | 0570-back-pause.js |
| backupValue | 38818 | 57 | — | 0570-back-pause.js |
| backupCheck | 38878 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38927 | 4 | — | 0570-back-pause.js |
| utf8Size | 38952 | 10 | — | 0570-back-pause.js |
| megabytes | 38962 | 1 | — | 0570-back-pause.js |
| groupedInt | 38963 | 1 | — | 0570-back-pause.js |
| backupOver | 38965 | 35 | — | 0570-back-pause.js |
| backupData | 39001 | 24 | — | 0570-back-pause.js |
| backupExport | 39025 | 31 | — | 0570-back-pause.js |
| backupSaved | 39057 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39071 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39089 | 13 | — | 0570-back-pause.js |
| backupArrived | 39103 | 7 | — | 0570-back-pause.js |
| backupSheet | 39111 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39141 | 1 | — | 0570-back-pause.js |
| defineEach | 39143 | 13 | — | 0570-back-pause.js |
| backupApply | 39156 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39207 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39208 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39241 | 3 | — | 0580-boot.js |
| activeSkin | 39244 | 1 | — | 0580-boot.js |
| skinFace | 39246 | 6 | — | 0580-boot.js |
| openSettingAt | 39253 | 8 | — | 0580-boot.js |
| openThemes | 39262 | 5 | — | 0580-boot.js |
| closeSkinTip | 39272 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39273 | 21 | skinTip | 0580-boot.js |
| tellBars | 39297 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39307 | 7 | — | 0580-boot.js |
| addKeyHint | 39315 | 4 | — | 0580-boot.js |
| syncKeyHints | 39319 | 6 | — | 0580-boot.js |
| fitKeyHints | 39327 | 13 | — | 0580-boot.js |
| applyTheme | 39341 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39372 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39397 | 19 | — | 0580-boot.js |
| chooseLanguage | 39419 | 5 | — | 0580-boot.js |
| langAutoLabel | 39425 | 5 | — | 0580-boot.js |
| langAutoNote | 39430 | 1 | — | 0580-boot.js |
| setLanguage | 39431 | 27 | — | 0580-boot.js |
| laterScript | 39487 | 23 | — | 0580-boot.js |
| holdTaps | 39512 | 18 | — | 0580-boot.js |
| readKatex | 39531 | 19 | — | 0580-boot.js |
| wordsMoved | 39554 | 7 | — | 0580-boot.js |
| afterStart | 39561 | 1 | — | 0580-boot.js |
| boot | 39562 | 34 | — | 0580-boot.js |
| startEngine | 39598 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39600 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39647 | 7 | — | 0580-boot.js |
