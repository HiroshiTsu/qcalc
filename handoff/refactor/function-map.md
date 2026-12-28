# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,629、ページの関数の一番上の関数 1,817、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24983 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33164 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32182 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26403 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5920 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34087 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24727 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27858 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29985 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15053 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36956 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18435 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27073 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23812 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9907 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21118 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35238 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22805 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21890 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18658 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12431 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23604 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31775 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28287 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19222 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34933 | 146 | tools | 0480-tools-1.js |
| revShells | 17914 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18178 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5216 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15757 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12601 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1932 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2927 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1753 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11649 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1939 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2432 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28468 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9015 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2894 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28581 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32054 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1936 | 61 | 2 | keepLine, releaseKept |
| histSel | 1913 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1941 | 8 | 2 | liveCell, liveCellOff |
| page | 2223 | 8 | 2 | setPage, settingsChanged |
| sugData | 13793 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1915 | 5 | 2 | memAdd, memOp |
| backupTip | 39156 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1913 | 4 | 2 | closeNews, showNews |
| fromBand | 1942 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5842 | 4 | 2 | commit, commitWork |
| stopping | 5842 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39221 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1913 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1941 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2012 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1940 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3701 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5842 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13114 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13793 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37850 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38464 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 30 | 1 | applyNumFmt |
| engineReady | 3701 | 13 | 1 | tryEngine |
| ansNos | 1771 | 10 | 1 | setAnsNos |
| PRO | 1311 | 6 | 1 | proChanged |
| dualKeys | 2432 | 6 | 1 | applyDualKeys |
| keysFolded | 2476 | 6 | 1 | foldKeys |
| rpnKeys | 2387 | 5 | 1 | buildKeypad |
| histTouching | 1955 | 4 | 1 | histTouchEnd |
| digitsSeen | 29401 | 4 | 1 | digitsMark |
| histReveal | 1945 | 3 | 1 | revealHistLine |
| pinch | 2072 | 3 | 1 | bindPinch |
| engineName | 37362 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1940 | 2 | 1 | showPreview |
| progEl | 2604 | 2 | 1 | progBand |
| rpnEl | 2804 | 2 | 1 | rpnPaint |
| previewTimer | 3701 | 2 | 1 | exprChanged |
| busyTimer | 5842 | 2 | 1 | commitWork |
| flashTimer | 6213 | 2 | 1 | flashRecorded |
| iRad | 16168 | 2 | 1 | computeCurveSolid |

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
| textMax | 880 | 1 | — | 0040-settings.js |
| clampText | 881 | 1 | — | 0040-settings.js |
| textFactor | 882 | 1 | — | 0040-settings.js |
| textScale | 883 | 1 | — | 0040-settings.js |
| histScale | 884 | 1 | — | 0040-settings.js |
| wrapMode | 892 | 1 | — | 0040-settings.js |
| wrapChars | 893 | 1 | — | 0040-settings.js |
| applyWrap | 894 | 5 | — | 0040-settings.js |
| applyTextSize | 903 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 919 | 5 | refitT | 0040-settings.js |
| setTextFactor | 926 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1002 | 4 | — | 0050-number-format.js |
| localeFormat | 1009 | 11 | — | 0050-number-format.js |
| groupLike | 1027 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1042 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1084 | 14 | — | 0050-number-format.js |
| isDigit | 1098 | 1 | — | 0050-number-format.js |
| dotInComma | 1100 | 1 | — | 0050-number-format.js |
| ungroupDots | 1106 | 5 | — | 0050-number-format.js |
| unApart | 1114 | 1 | — | 0050-number-format.js |
| toInternal | 1115 | 12 | — | 0050-number-format.js |
| basedPoint | 1128 | 1 | — | 0050-number-format.js |
| toDisplay | 1133 | 1 | — | 0050-number-format.js |
| answerDisplay | 1135 | 1 | — | 0050-number-format.js |
| withSigns | 1136 | 7 | — | 0050-number-format.js |
| displayed | 1143 | 8 | — | 0050-number-format.js |
| mathSource | 1168 | 13 | — | 0050-number-format.js |
| commaMath | 1182 | 17 | — | 0050-number-format.js |
| decSign | 1200 | 1 | — | 0050-number-format.js |
| digitSpaces | 1212 | 27 | — | 0050-number-format.js |
| groupedRun | 1242 | 11 | — | 0050-number-format.js |
| barsProblem | 1256 | 5 | — | 0050-number-format.js |
| formatProblem | 1262 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1312 | 8 | — | 0060-pro.js |
| proOffered | 1320 | 1 | — | 0060-pro.js |
| hasPro | 1321 | 1 | — | 0060-pro.js |
| proGate | 1392 | 6 | — | 0060-pro.js |
| maxPrecision | 1398 | 1 | — | 0060-pro.js |
| try3dLeft | 1408 | 4 | — | 0060-pro.js |
| can3d | 1412 | 1 | — | 0060-pro.js |
| may3d | 1414 | 1 | — | 0060-pro.js |
| open3dOk | 1416 | 6 | — | 0060-pro.js |
| startTry3d | 1422 | 6 | — | 0060-pro.js |
| endTry3d | 1429 | 7 | — | 0060-pro.js |
| showTry3d | 1436 | 1 | — | 0060-pro.js |
| trycadLeft | 1441 | 1 | — | 0060-pro.js |
| trycadMark | 1445 | 1 | — | 0060-pro.js |
| trycadWasOn | 1446 | 1 | — | 0060-pro.js |
| cadOk | 1447 | 12 | — | 0060-pro.js |
| endTrycad | 1459 | 6 | — | 0060-pro.js |
| left3d | 1467 | 6 | — | 0060-pro.js |
| reviewApi | 1497 | 4 | — | 0060-pro.js |
| reviewRec | 1501 | 1 | — | 0060-pro.js |
| installTime | 1509 | 6 | — | 0060-pro.js |
| reviewWhy | 1516 | 22 | — | 0060-pro.js |
| reviewMoment | 1539 | 6 | — | 0060-pro.js |
| askReview | 1545 | 6 | — | 0060-pro.js |
| reviewNote | 1551 | 1 | — | 0060-pro.js |
| noteUse | 1557 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1562 | 9 | — | 0060-pro.js |
| reviewDone | 1572 | 7 | — | 0060-pro.js |
| decimalsOnly | 1586 | 1 | — | 0060-pro.js |
| withFraction | 1588 | 1 | — | 0060-pro.js |
| optsFor | 1589 | 4 | — | 0060-pro.js |
| addNotes | 1596 | 4 | — | 0060-pro.js |
| exactBeside | 1603 | 4 | — | 0060-pro.js |
| plainerForms | 1607 | 19 | — | 0060-pro.js |
| engineOpts | 1626 | 7 | — | 0060-pro.js |
| timeLimit | 1658 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1676 | 14 | — | 0070-history.js |
| histLineCheck | 1718 | 16 | — | 0070-history.js |
| validAnsNo | 1734 | 1 | — | 0070-history.js |
| histNoOf | 1752 | 1 | — | 0070-history.js |
| numberLines | 1755 | 6 | histNo | 0070-history.js |
| ansSkip | 1770 | 1 | — | 0070-history.js |
| setAnsNos | 1779 | 4 | ansNos | 0070-history.js |
| ansOf | 1785 | 13 | — | 0070-history.js |
| ansFollowHistory | 1800 | 9 | — | 0070-history.js |
| ansOfNow | 1810 | 7 | — | 0070-history.js |
| keepAsAns | 1819 | 15 | — | 0070-history.js |
| ansAgain | 1834 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1857 | 6 | — | 0070-history.js |
| ansNowAt | 1864 | 6 | — | 0070-history.js |
| toAsk | 1885 | 1 | — | 0070-history.js |
| askUses | 1886 | 16 | — | 0070-history.js |
| saveHistoryNow | 1903 | 1 | — | 0070-history.js |
| trimHistory | 1906 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1966 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1972 | 1 | — | 0080-elements-1.js |
| histUser | 1973 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1974 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2000 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2015 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2026 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2048 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2054 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2073 | 1 | — | 0080-elements-1.js |
| pinchApply | 2076 | 9 | — | 0080-elements-1.js |
| freezeLong | 2089 | 9 | — | 0080-elements-1.js |
| thawLong | 2098 | 1 | — | 0080-elements-1.js |
| bindPinch | 2099 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2209 | 1 | — | 0080-elements-1.js |
| makeKey | 2248 | 46 | — | 0080-elements-1.js |
| bindPress | 2297 | 25 | — | 0080-elements-1.js |
| openVarPop | 2325 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2337 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2343 | 1 | — | 0080-elements-1.js |
| symPage | 2347 | 23 | — | 0080-elements-1.js |
| symFields | 2371 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2388 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2434 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2457 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2458 | 12 | — | 0080-elements-1.js |
| foldKeys | 2477 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2493 | 35 | — | 0080-elements-1.js |
| setPage | 2528 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2541 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2554 | 9 | — | 0080-elements-1.js |
| progOn | 2574 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2575 | 4 | — | 0080-elements-1.js |
| progType | 2580 | 7 | — | 0080-elements-1.js |
| progInt | 2588 | 5 | — | 0080-elements-1.js |
| progParts | 2593 | 11 | — | 0080-elements-1.js |
| progBand | 2605 | 10 | progEl | 0080-elements-1.js |
| progSave | 2615 | 1 | — | 0080-elements-1.js |
| rpnClean | 2631 | 10 | — | 0080-elements-1.js |
| rpnItem | 2642 | 8 | — | 0080-elements-1.js |
| rpnLine | 2651 | 1 | — | 0080-elements-1.js |
| rpnFill | 2653 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2660 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2667 | 1 | — | 0080-elements-1.js |
| rpnSave | 2669 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2670 | 1 | — | 0080-elements-1.js |
| rpnKey | 2674 | 7 | — | 0080-elements-1.js |
| rpnArg | 2684 | 14 | — | 0080-elements-1.js |
| rpnWork | 2701 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2711 | 1 | — | 0080-elements-1.js |
| rpnTake | 2712 | 16 | — | 0080-elements-1.js |
| rpnOp | 2728 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2753 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2764 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2775 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2781 | 7 | — | 0080-elements-1.js |
| rpnShown | 2792 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2805 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2834 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2837 | 6 | — | 0080-elements-1.js |
| progRefresh | 2844 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2849 | 37 | — | 0080-elements-1.js |
| offerUndo | 2895 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2900 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2918 | 6 | — | 0080-elements-1.js |
| nfOpts | 2928 | 1 | — | 0080-elements-1.js |
| tgt | 2932 | 1 | — | 0080-elements-1.js |
| boxed | 2932 | 1 | — | 0080-elements-1.js |
| targetChanged | 2935 | 1 | — | 0080-elements-1.js |
| boxSelected | 2937 | 1 | — | 0080-elements-1.js |
| stepOver | 2939 | 1 | — | 0080-elements-1.js |
| insert | 2940 | 34 | — | 0080-elements-1.js |
| naturalKey | 2979 | 17 | — | 0080-elements-1.js |
| naturalMove | 2998 | 11 | — | 0080-elements-1.js |
| mlOn | 3017 | 1 | — | 0080-elements-1.js |
| mlSetup | 3028 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3059 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3061 | 1 | — | 0080-elements-1.js |
| mlFromField | 3065 | 22 | — | 0080-elements-1.js |
| mlPlain | 3087 | 5 | — | 0080-elements-1.js |
| mlChanged | 3094 | 9 | — | 0080-elements-1.js |
| mlText | 3103 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3104 | 2 | — | 0080-elements-1.js |
| mlWords | 3107 | 5 | — | 0080-elements-1.js |
| mlInsert | 3113 | 14 | — | 0080-elements-1.js |
| mlAction | 3128 | 8 | — | 0080-elements-1.js |
| action | 3136 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3226 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3345 | 14 | — | 0080-elements-1.js |
| autosize | 3359 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3381 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3388 | 15 | — | 0080-elements-1.js |
| revealX | 3403 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3426 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3461 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3462 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3498 | 1 | — | 0086-key-modes.js |
| kmParen | 3500 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3506 | 5 | — | 0086-key-modes.js |
| kmBuild | 3511 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 4 | — | 0086-key-modes.js |
| kmSync | 3548 | 23 | — | 0086-key-modes.js |
| kmLeave | 3572 | 1 | — | 0086-key-modes.js |
| focusExpr | 3573 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3587 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3606 | 9 | — | 0090-elements-2.js |
| givenExpr | 3622 | 47 | — | 0090-elements-2.js |
| stopped | 3670 | 1 | — | 0090-elements-2.js |
| partOnly | 3672 | 14 | — | 0090-elements-2.js |
| leftOver | 3687 | 4 | — | 0090-elements-2.js |
| normalizeField | 3691 | 7 | — | 0090-elements-2.js |
| draftNow | 3703 | 1 | — | 0090-elements-2.js |
| noteField | 3708 | 9 | — | 0090-elements-2.js |
| stepField | 3717 | 13 | — | 0090-elements-2.js |
| syncTyping | 3769 | 1 | — | 0090-elements-2.js |
| widthsNow | 3773 | 1 | — | 0090-elements-2.js |
| exprChanged | 3776 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3800 | 1 | — | 0090-elements-2.js |
| asRead | 3801 | 1 | — | 0090-elements-2.js |
| treeProblem | 3809 | 28 | — | 0090-elements-2.js |
| isOpen | 3838 | 1 | — | 0090-elements-2.js |
| updateMathView | 3842 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3875 | 9 | — | 0090-elements-2.js |
| mathMarks | 3887 | 9 | — | 0090-elements-2.js |
| naturalSource | 3902 | 8 | — | 0090-elements-2.js |
| revealAt | 3910 | 10 | — | 0090-elements-2.js |
| revealIn | 3921 | 5 | — | 0090-elements-2.js |
| inputNotes | 3972 | 72 | — | 0090-elements-2.js |
| withNotes | 4046 | 10 | — | 0090-elements-2.js |
| previewFor | 4058 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4083 | 9 | — | 0090-elements-2.js |
| previewRefs | 4095 | 9 | — | 0090-elements-2.js |
| stopPreview | 4106 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4107 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4146 | 17 | — | 0090-elements-2.js |
| resultOf | 4165 | 1 | — | 0090-elements-2.js |
| shownText | 4166 | 6 | — | 0090-elements-2.js |
| displayResult | 4172 | 7 | — | 0090-elements-2.js |
| typedAgain | 4183 | 5 | — | 0090-elements-2.js |
| copyResultText | 4188 | 5 | — | 0090-elements-2.js |
| latexOf | 4196 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4230 | 20 | — | 0090-elements-2.js |
| ungroupText | 4252 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4258 | 4 | — | 0090-elements-2.js |
| resultText | 4262 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4273 | 40 | — | 0090-elements-2.js |
| supText | 4326 | 1 | — | 0090-elements-2.js |
| topApprox | 4328 | 13 | — | 0090-elements-2.js |
| answerWords | 4344 | 6 | — | 0090-elements-2.js |
| resultLines | 4351 | 7 | — | 0090-elements-2.js |
| hasUnits | 4359 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4367 | 7 | — | 0090-elements-2.js |
| numberNodes | 4377 | 41 | — | 0090-elements-2.js |
| plainInto | 4419 | 14 | — | 0090-elements-2.js |
| groupText | 4439 | 14 | — | 0090-elements-2.js |
| mathWords | 4457 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4521 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4552 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4589 | 7 | — | 0090-elements-2.js |
| showResult | 4596 | 20 | — | 0090-elements-2.js |
| showReply | 4616 | 1 | — | 0090-elements-2.js |
| fitLines | 4619 | 34 | — | 0090-elements-2.js |
| isMathWord | 4656 | 1 | — | 0090-elements-2.js |
| mathResult | 4659 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4873 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4874 | 6 | — | 0090-elements-2.js |
| argName | 4960 | 8 | — | 0090-elements-2.js |
| argNames | 4968 | 1 | — | 0090-elements-2.js |
| kindText | 4969 | 7 | — | 0090-elements-2.js |
| localMessage | 4978 | 16 | — | 0090-elements-2.js |
| sayable | 5002 | 1 | — | 0090-elements-2.js |
| POLE | 5003 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5004 | 1 | — | 0090-elements-2.js |
| typedCall | 5006 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5010 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5021 | 1 | — | 0100-giac-1.js |
| casKind | 5025 | 4 | — | 0100-giac-1.js |
| lateReply | 5029 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5031 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5044 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5045 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5055 | 7 | — | 0100-giac-1.js |
| casHint | 5063 | 13 | — | 0100-giac-1.js |
| casLoad | 5079 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5083 | 9 | — | 0100-giac-1.js |
| casFailText | 5094 | 1 | — | 0100-giac-1.js |
| casPlain | 5101 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5102 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5107 | 6 | — | 0100-giac-1.js |
| casChecks | 5116 | 1 | — | 0100-giac-1.js |
| casSame | 5117 | 1 | — | 0100-giac-1.js |
| casClose | 5117 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5118 | 1 | — | 0100-giac-1.js |
| casCheck | 5118 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5125 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5155 | 21 | — | 0100-giac-1.js |
| casAngled | 5181 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5187 | 16 | — | 0100-giac-1.js |
| casSigned | 5206 | 9 | — | 0100-giac-1.js |
| casTry | 5216 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5364 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5387 | 65 | — | 0100-giac-1.js |
| whyNone | 5453 | 6 | — | 0100-giac-1.js |
| topArgs | 5460 | 10 | — | 0100-giac-1.js |
| orderNote | 5472 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5475 | 1 | — | 0100-giac-1.js |
| engineForm | 5476 | 1 | — | 0100-giac-1.js |
| exactAgain | 5487 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5498 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5536 | 15 | — | 0100-giac-1.js |
| quantityName | 5551 | 1 | — | 0100-giac-1.js |
| dimText | 5553 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5565 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5575 | 11 | — | 0100-giac-1.js |
| targetOf | 5587 | 19 | — | 0100-giac-1.js |
| dimSum | 5607 | 1 | — | 0100-giac-1.js |
| powersOf | 5608 | 1 | — | 0100-giac-1.js |
| sourceOf | 5610 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5629 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5630 | 1 | — | 0100-giac-1.js |
| otherKind | 5631 | 1 | — | 0100-giac-1.js |
| nearKind | 5634 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5692 | 25 | — | 0100-giac-1.js |
| showPreview | 5725 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5737 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5738 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5739 | 39 | — | 0100-giac-1.js |
| inchHint | 5781 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5795 | 1 | — | 0100-giac-1.js |
| symbolNote | 5798 | 21 | — | 0100-giac-1.js |
| inNote | 5820 | 4 | — | 0100-giac-1.js |
| inchNote | 5824 | 10 | — | 0100-giac-1.js |
| cutMessage | 5835 | 6 | — | 0100-giac-1.js |
| STARTING | 5842 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5857 | 1 | — | 0100-giac-1.js |
| fieldStep | 5858 | 1 | — | 0100-giac-1.js |
| later | 5859 | 1 | — | 0100-giac-1.js |
| waits | 5860 | 1 | — | 0100-giac-1.js |
| commit | 5881 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5900 | 5 | — | 0100-giac-1.js |
| unanswered | 5907 | 7 | — | 0100-giac-1.js |
| exactCame | 5917 | 3 | — | 0100-giac-1.js |
| commitWork | 5920 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6205 | 1 | — | 0100-giac-1.js |
| keptStale | 6206 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6210 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6214 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6225 | 11 | — | 0100-giac-1.js |
| keepLine | 6236 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6277 | 20 | — | 0100-giac-1.js |
| releaseKept | 6299 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6331 | 1 | — | 0100-giac-1.js |
| keptCut | 6338 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6389 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6414 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6447 | 16 | — | 0100-giac-1.js |
| definitionKept | 6465 | 23 | — | 0100-giac-1.js |
| definitionMade | 6488 | 11 | — | 0100-giac-1.js |
| setInput | 6499 | 12 | — | 0100-giac-1.js |
| hasAns | 6517 | 1 | — | 0110-giac-2.js |
| ansResolved | 6518 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6539 | 7 | — | 0110-giac-2.js |
| announce | 6571 | 7 | — | 0110-giac-2.js |
| formBoxes | 6604 | 1 | — | 0110-giac-2.js |
| cfRow | 6606 | 1 | — | 0110-giac-2.js |
| cfCol | 6607 | 1 | — | 0110-giac-2.js |
| cfOp | 6608 | 1 | — | 0110-giac-2.js |
| cfBig | 6609 | 1 | — | 0110-giac-2.js |
| cfT | 6610 | 1 | — | 0110-giac-2.js |
| cfLbl | 6611 | 1 | — | 0110-giac-2.js |
| textWidth | 6711 | 1 | — | 0110-giac-2.js |
| cfTeX | 6713 | 1 | — | 0110-giac-2.js |
| renderTeX | 6714 | 4 | — | 0110-giac-2.js |
| scanBox | 6722 | 11 | — | 0110-giac-2.js |
| boxText | 6734 | 5 | — | 0110-giac-2.js |
| asUnknown | 6742 | 5 | — | 0110-giac-2.js |
| formUnknown | 6750 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6752 | 9 | — | 0110-giac-2.js |
| formVar | 6762 | 5 | — | 0110-giac-2.js |
| formValue | 6767 | 10 | — | 0110-giac-2.js |
| eqNames | 6778 | 4 | — | 0110-giac-2.js |
| countEq | 6782 | 1 | — | 0110-giac-2.js |
| formProblems | 6784 | 36 | — | 0110-giac-2.js |
| formMissing | 6821 | 9 | — | 0110-giac-2.js |
| openForm | 6831 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6954 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7016 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7040 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7090 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7094 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7129 | 7 | — | 0110-giac-2.js |
| showCellPos | 7136 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7141 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7170 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7180 | 1 | — | 0110-giac-2.js |
| buildEquations | 7181 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7215 | 2 | — | 0110-giac-2.js |
| removeEquation | 7217 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7228 | 6 | — | 0110-giac-2.js |
| eqSide | 7235 | 5 | — | 0110-giac-2.js |
| solveExpr | 7240 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7254 | 4 | — | 0110-giac-2.js |
| closeForm | 7258 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7270 | 4 | — | 0110-giac-2.js |
| focusBox | 7277 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7286 | 11 | — | 0110-giac-2.js |
| formEnter | 7300 | 17 | — | 0110-giac-2.js |
| formChanged | 7317 | 68 | — | 0110-giac-2.js |
| revealResult | 7389 | 14 | — | 0110-giac-2.js |
| formInsert | 7404 | 17 | — | 0110-giac-2.js |
| formCalculate | 7421 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7454 | 8 | — | 0110-giac-2.js |
| formRestore | 7462 | 8 | — | 0110-giac-2.js |
| formRemember | 7471 | 19 | — | 0110-giac-2.js |
| keepDraft | 7493 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7498 | 5 | — | 0110-giac-2.js |
| formStep | 7504 | 14 | — | 0110-giac-2.js |
| formClear | 7518 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7529 | 23 | — | 0110-giac-2.js |
| matrixCells | 7553 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7563 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7576 | 8 | — | 0110-giac-2.js |
| tableIn | 7593 | 18 | — | 0110-giac-2.js |
| splitRow | 7611 | 1 | — | 0110-giac-2.js |
| pasteValue | 7627 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7635 | 10 | — | 0110-giac-2.js |
| pastedValues | 7646 | 7 | — | 0110-giac-2.js |
| pastedCells | 7654 | 8 | — | 0110-giac-2.js |
| pasteText | 7664 | 6 | — | 0110-giac-2.js |
| clipApi | 7673 | 1 | — | 0110-giac-2.js |
| clipShow | 7676 | 4 | — | 0110-giac-2.js |
| clipLook | 7680 | 8 | — | 0110-giac-2.js |
| clipPaste | 7688 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7701 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7770 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7779 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7808 | 27 | — | 0110-giac-2.js |
| parseBlock | 7836 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7850 | 21 | — | 0110-giac-2.js |
| formPaste | 7871 | 28 | — | 0110-giac-2.js |
| splitTop | 7901 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7912 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7955 | 9 | — | 0110-giac-2.js |
| hasX | 7970 | 1 | — | 0110-giac-2.js |
| r6 | 7971 | 1 | — | 0110-giac-2.js |
| eqVars | 7972 | 4 | — | 0110-giac-2.js |
| formGraphable | 7976 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7996 | 12 | — | 0110-giac-2.js |
| around | 8008 | 1 | — | 0110-giac-2.js |
| pairText | 8010 | 1 | — | 0110-giac-2.js |
| formGraph | 8011 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8095 | 11 | — | 0120-giac-3.js |
| plotSystem | 8107 | 15 | — | 0120-giac-3.js |
| matrixRows | 8133 | 15 | — | 0120-giac-3.js |
| graphRoute | 8148 | 39 | — | 0120-giac-3.js |
| graphOf | 8187 | 23 | — | 0120-giac-3.js |
| graphLabel | 8211 | 2 | — | 0120-giac-3.js |
| plottable | 8218 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8227 | 1 | — | 0120-giac-3.js |
| beforeClose | 8229 | 4 | — | 0120-giac-3.js |
| selectBox | 8235 | 17 | — | 0120-giac-3.js |
| firstPart | 8254 | 1 | — | 0120-giac-3.js |
| referenceParts | 8268 | 1 | — | 0120-giac-3.js |
| referenceText | 8269 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8270 | 1 | — | 0120-giac-3.js |
| lineRefs | 8272 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8273 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8300 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8322 | 1 | — | 0120-giac-3.js |
| asValue | 8325 | 1 | — | 0120-giac-3.js |
| refsPut | 8327 | 23 | — | 0120-giac-3.js |
| putAns | 8356 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8367 | 1 | — | 0120-giac-3.js |
| isOwnName | 8378 | 1 | — | 0120-giac-3.js |
| ansApart | 8379 | 1 | — | 0120-giac-3.js |
| ansFixed | 8380 | 12 | — | 0120-giac-3.js |
| ansNot | 8392 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8406 | 1 | — | 0120-giac-3.js |
| hasConstant | 8439 | 4 | — | 0120-giac-3.js |
| rowValue | 8444 | 9 | — | 0120-giac-3.js |
| wrapValue | 8458 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8461 | 7 | — | 0120-giac-3.js |
| roundHowText | 8469 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8475 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8481 | 1 | — | 0120-giac-3.js |
| sureZeros | 8486 | 6 | — | 0120-giac-3.js |
| endsOf | 8493 | 4 | — | 0120-giac-3.js |
| farFrom | 8498 | 8 | — | 0120-giac-3.js |
| halfUlp | 8507 | 1 | — | 0120-giac-3.js |
| keptValue | 8515 | 11 | — | 0120-giac-3.js |
| applyUnc | 8528 | 1 | — | 0120-giac-3.js |
| settlePM | 8533 | 1 | — | 0120-giac-3.js |
| settleUnc | 8538 | 24 | — | 0120-giac-3.js |
| pmRight | 8579 | 1 | — | 0120-giac-3.js |
| lossKind | 8580 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8595 | 1 | — | 0120-giac-3.js |
| lossFound | 8599 | 18 | — | 0120-giac-3.js |
| settleLoss | 8619 | 35 | — | 0120-giac-3.js |
| lossPreview | 8656 | 6 | — | 0120-giac-3.js |
| decParts | 8664 | 1 | — | 0120-giac-3.js |
| sigDigits | 8666 | 1 | — | 0120-giac-3.js |
| roundSig | 8668 | 1 | — | 0120-giac-3.js |
| decAgree | 8670 | 1 | — | 0120-giac-3.js |
| curPrecision | 8672 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8676 | 1 | — | 0120-giac-3.js |
| ansBack | 8692 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8710 | 1 | — | 0120-giac-3.js |
| bigGet | 8716 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8719 | 1 | — | 0120-giac-3.js |
| bigTried | 8720 | 1 | — | 0120-giac-3.js |
| hpGet | 8721 | 1 | — | 0120-giac-3.js |
| selUnc | 8725 | 5 | — | 0120-giac-3.js |
| lineUsable | 8731 | 1 | — | 0120-giac-3.js |
| refApprox | 8733 | 7 | — | 0120-giac-3.js |
| refineRefs | 8744 | 36 | — | 0120-giac-3.js |
| askExact | 8790 | 8 | — | 0120-giac-3.js |
| askValue | 8798 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8814 | 23 | — | 0120-giac-3.js |
| knowSure | 8839 | 26 | — | 0120-giac-3.js |
| sureRefs | 8866 | 6 | — | 0120-giac-3.js |
| lineAgain | 8877 | 1 | — | 0120-giac-3.js |
| ungrouped | 8878 | 1 | — | 0120-giac-3.js |
| bigExact | 8879 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8920 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8932 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8938 | 4 | — | 0120-giac-3.js |
| insertResult | 8943 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8982 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8991 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8993 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8999 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9000 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9008 | 1 | — | 0120-giac-3.js |
| renderHistory | 9016 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9055 | 6 | — | 0120-giac-3.js |
| drawOlder | 9061 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9079 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9083 | 12 | — | 0120-giac-3.js |
| historyItem | 9096 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9159 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9185 | 16 | — | 0120-giac-3.js |
| oneItems | 9208 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9209 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9210 | 11 | — | 0120-giac-3.js |
| oneLines | 9221 | 14 | — | 0120-giac-3.js |
| edgeFade | 9237 | 6 | — | 0120-giac-3.js |
| fadeSel | 9247 | 1 | — | 0120-giac-3.js |
| fadesIn | 9248 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9261 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9274 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9305 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9357 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9358 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9366 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9401 | 1 | — | 0120-giac-3.js |
| historyMenu | 9402 | 93 | — | 0120-giac-3.js |
| functionOfX | 9497 | 8 | — | 0120-giac-3.js |
| outerParens | 9506 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9521 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9580 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9590 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9602 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9617 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9622 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9635 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9637 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9650 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9653 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9674 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9680 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9681 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9688 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9718 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9719 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9723 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9741 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9859 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9907 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10098 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10160 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10195 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10216 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11330 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11344 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11353 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11354 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11371 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11376 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11388 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11398 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11460 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11500 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11633 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11675 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11682 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11683 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11695 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11696 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11697 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11698 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11704 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11730 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11744 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11751 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11767 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11836 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11878 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11887 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11896 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11905 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11915 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11931 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11939 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11945 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11961 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11966 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11978 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11979 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11981 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11984 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11990 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12003 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12004 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12006 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12013 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12034 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12045 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12056 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12077 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12087 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12097 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12104 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12112 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12113 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12162 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12166 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12176 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12225 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12243 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12244 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12245 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12246 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12249 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12254 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12261 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12264 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12277 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12279 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12290 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12298 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12326 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12328 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12342 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12358 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12392 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12406 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12413 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12414 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12426 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12431 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12593 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12603 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12621 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12630 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12651 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12657 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12678 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12684 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12694 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12709 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12742 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12747 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12786 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12816 | 4 | — | 0150-a-line-of-the.js |
| layers | 12820 | 17 | — | 0150-a-line-of-the.js |
| panel | 12839 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12884 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12959 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12990 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13007 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13058 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13088 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13115 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13120 | 14 | — | 0160-examples.js |
| runStarter | 13134 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13144 | 1 | — | 0160-examples.js |
| useExample | 13286 | 4 | — | 0160-examples.js |
| openExamples | 13290 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13326 | 8 | — | 0170-catalogs.js |
| readCatalog | 13341 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13407 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13415 | 7 | — | 0170-catalogs.js |
| catName | 13463 | 1 | — | 0170-catalogs.js |
| openCatalog | 13633 | 67 | — | 0170-catalogs.js |
| localName | 13705 | 8 | — | 0170-catalogs.js |
| catalogRow | 13713 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13753 | 6 | — | 0170-catalogs.js |
| argSep | 13761 | 1 | — | 0170-catalogs.js |
| syntaxText | 13762 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13773 | 4 | — | 0170-catalogs.js |
| useItem | 13777 | 5 | — | 0170-catalogs.js |
| unitText | 13820 | 5 | — | 0170-catalogs.js |
| loadSugData | 13825 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13832 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13860 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13876 | 15 | — | 0170-catalogs.js |
| unitsIn | 13893 | 14 | — | 0170-catalogs.js |
| unitNote | 13907 | 1 | — | 0170-catalogs.js |
| conversionChips | 13947 | 13 | — | 0170-catalogs.js |
| nameChips | 13962 | 40 | — | 0170-catalogs.js |
| unitCategory | 14003 | 4 | — | 0170-catalogs.js |
| showSuggest | 14007 | 11 | — | 0170-catalogs.js |
| applySuggest | 14019 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14046 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14088 | 62 | — | 0170-catalogs.js |
| argContext | 14156 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14174 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14211 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14243 | 1 | — | 0180-plot.js |
| topParts | 14245 | 12 | — | 0180-plot.js |
| topEquals | 14258 | 9 | — | 0180-plot.js |
| polarText | 14268 | 1 | — | 0180-plot.js |
| lineItems | 14270 | 28 | — | 0180-plot.js |
| equal2dKey | 14302 | 1 | — | 0180-plot.js |
| equal2dFor | 14303 | 9 | — | 0180-plot.js |
| plotItems | 14312 | 7 | — | 0180-plot.js |
| itemDefines | 14322 | 1 | — | 0180-plot.js |
| boxKind | 14337 | 1 | — | 0180-plot.js |
| tRange | 14339 | 1 | — | 0180-plot.js |
| sampleCurve | 14341 | 28 | — | 0180-plot.js |
| marchCells | 14371 | 48 | — | 0180-plot.js |
| gridAxis | 14419 | 1 | — | 0180-plot.js |
| computeImplicit | 14421 | 50 | — | 0180-plot.js |
| implicitWindow | 14472 | 8 | — | 0180-plot.js |
| shownExpr | 14483 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14495 | 1 | — | 0190-sliders.js |
| fkLetters | 14498 | 4 | — | 0190-sliders.js |
| sliderLetters | 14502 | 10 | — | 0190-sliders.js |
| withSliders | 14513 | 4 | — | 0190-sliders.js |
| sliderOf | 14520 | 9 | — | 0190-sliders.js |
| sliderSet | 14529 | 5 | — | 0190-sliders.js |
| sliderValues | 14534 | 5 | — | 0190-sliders.js |
| sliderShown | 14539 | 1 | — | 0190-sliders.js |
| sliderBox | 14542 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14670 | 22 | — | 0190-sliders.js |
| sliderGif | 14694 | 39 | — | 0190-sliders.js |
| frameWithBand | 14734 | 12 | — | 0190-sliders.js |
| closedCurve | 14748 | 6 | — | 0190-sliders.js |
| selfCrossings | 14760 | 35 | — | 0190-sliders.js |
| crossesItself | 14795 | 40 | — | 0190-sliders.js |
| polarCover | 14844 | 42 | — | 0190-sliders.js |
| overlapShare | 14886 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14926 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14957 | 1 | — | 0190-sliders.js |
| curveValue | 14958 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14979 | 23 | — | 0190-sliders.js |
| computeCurves | 15002 | 12 | — | 0190-sliders.js |
| curvesBox | 15015 | 8 | — | 0190-sliders.js |
| drawCurves | 15023 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15043 | 10 | — | 0190-sliders.js |
| openPlot | 15053 | 213 | — | 0190-sliders.js |
| openPlotWith | 15274 | 30 | — | 0190-sliders.js |
| askEngine | 15309 | 4 | — | 0190-sliders.js |
| askNumber | 15318 | 4 | — | 0190-sliders.js |
| askText | 15324 | 1 | — | 0190-sliders.js |
| withoutC | 15328 | 8 | — | 0190-sliders.js |
| applyPending | 15337 | 45 | — | 0190-sliders.js |
| compute | 15382 | 98 | — | 0190-sliders.js |
| autoView | 15480 | 50 | — | 0190-sliders.js |
| ctlRoom | 15531 | 4 | — | 0190-sliders.js |
| withoutRoom | 15536 | 5 | — | 0190-sliders.js |
| gifRoom | 15542 | 5 | — | 0190-sliders.js |
| niceStep | 15547 | 6 | — | 0190-sliders.js |
| fmt | 15554 | 7 | — | 0190-sliders.js |
| gridValues | 15563 | 8 | — | 0190-sliders.js |
| viewOk | 15572 | 4 | — | 0190-sliders.js |
| draw | 15576 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15687 | 27 | — | 0190-sliders.js |
| shortValue | 15716 | 10 | — | 0190-sliders.js |
| zoom | 15726 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15757 | 134 | — | 0190-sliders.js |
| showPoint | 15891 | 22 | — | 0190-sliders.js |
| setItems | 15914 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15946 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15994 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15995 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16000 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16016 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16020 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16021 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16036 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16065 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16079 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16104 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16171 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16172 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16174 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16178 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16190 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16204 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16210 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16219 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16245 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16263 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16287 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16299 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16308 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16311 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16313 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16321 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16341 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16364 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16372 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16374 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16388 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16414 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16416 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16422 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16444 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16446 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16466 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16489 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16495 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16502 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16524 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16555 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16561 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16571 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16603 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16623 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16625 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16635 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16653 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16661 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16668 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16685 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16697 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16710 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16712 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16717 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16723 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16724 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16726 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16727 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16734 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16744 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16752 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16804 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16825 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16830 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16838 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16853 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16885 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16954 | 65 | — | 0230-area.js |
| syncAreaBox | 17020 | 8 | — | 0230-area.js |
| setAreaOpen | 17030 | 11 | — | 0230-area.js |
| revToggled | 17043 | 11 | — | 0230-area.js |
| revFailed | 17062 | 6 | — | 0230-area.js |
| revLit | 17068 | 1 | — | 0230-area.js |
| revTo3d | 17069 | 25 | — | 0230-area.js |
| revHint | 17096 | 13 | — | 0230-area.js |
| revReady | 17111 | 7 | — | 0230-area.js |
| buildShapes | 17122 | 27 | — | 0230-area.js |
| buildShapes2d | 17149 | 1 | — | 0230-area.js |
| drawShape2d | 17152 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17164 | 23 | — | 0230-area.js |
| areaG | 17187 | 1 | — | 0230-area.js |
| areaTyped | 17191 | 1 | — | 0230-area.js |
| areaPairChanged | 17192 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17264 | 16 | — | 0230-area.js |
| findCrossings | 17284 | 44 | — | 0230-area.js |
| crossingsOver | 17331 | 12 | — | 0230-area.js |
| short | 17344 | 1 | — | 0230-area.js |
| splitRoots | 17346 | 8 | — | 0230-area.js |
| computeArea | 17357 | 12 | — | 0230-area.js |
| areaNotDrawn | 17370 | 10 | — | 0230-area.js |
| areaKey | 17381 | 4 | — | 0230-area.js |
| showAreaMode | 17385 | 7 | — | 0230-area.js |
| setAreaMode | 17392 | 11 | — | 0230-area.js |
| revealArea | 17404 | 9 | — | 0230-area.js |
| computeAreaOnly | 17414 | 95 | — | 0230-area.js |
| seriesY | 17511 | 11 | — | 0230-area.js |
| drawArea | 17522 | 88 | — | 0230-area.js |
| fmtK | 17611 | 5 | — | 0230-area.js |
| revState | 17617 | 4 | — | 0230-area.js |
| revUndoable | 17621 | 12 | — | 0230-area.js |
| revRestore | 17633 | 7 | — | 0230-area.js |
| revOpen | 17641 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17660 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17661 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17663 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17668 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17680 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17683 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17696 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17711 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17760 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17767 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17774 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17785 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17808 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17829 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17843 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17853 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17857 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17912 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17914 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18060 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18087 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18178 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18324 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18356 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18369 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18385 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18386 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18388 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18400 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18413 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18420 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18424 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18435 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18641 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18658 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18824 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18842 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18845 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18869 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18889 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18896 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18921 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18934 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19000 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19113 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19148 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19161 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19191 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19213 | 1 | — | 0260-volume.js |
| shapeTo3d | 19215 | 7 | — | 0260-volume.js |
| buildVolume3d | 19222 | 146 | — | 0260-volume.js |
| volumeAuto | 19370 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19382 | 7 | — | 0260-volume.js |
| drawSphere | 19391 | 26 | — | 0260-volume.js |
| clearVolume | 19418 | 8 | — | 0260-volume.js |
| setVolumeShade | 19428 | 15 | — | 0260-volume.js |
| solidNow | 19451 | 7 | — | 0260-volume.js |
| showSolidValues | 19458 | 17 | — | 0260-volume.js |
| solidRefresh | 19476 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19481 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19488 | 30 | — | 0260-volume.js |
| volumeSetup | 19519 | 10 | — | 0260-volume.js |
| realRegion | 19539 | 10 | — | 0260-volume.js |
| findRealRegion | 19549 | 58 | — | 0260-volume.js |
| signChanges | 19608 | 9 | — | 0260-volume.js |
| polar | 19617 | 1 | — | 0260-volume.js |
| regionExpr | 19620 | 6 | — | 0260-volume.js |
| regionNumeric | 19628 | 10 | — | 0260-volume.js |
| regionDigits | 19639 | 1 | — | 0260-volume.js |
| regionExact | 19645 | 1 | — | 0260-volume.js |
| regionIntegral | 19648 | 8 | — | 0260-volume.js |
| aboutValue | 19657 | 1 | — | 0260-volume.js |
| computeVolume | 19660 | 32 | — | 0260-volume.js |
| encOffer | 19695 | 9 | — | 0260-volume.js |
| computeSurface | 19706 | 71 | — | 0260-volume.js |
| encD | 19800 | 1 | — | 0260-volume.js |
| encGrid | 19802 | 5 | — | 0260-volume.js |
| encParts | 19808 | 22 | — | 0260-volume.js |
| encEdge | 19832 | 14 | — | 0260-volume.js |
| nearSimples | 19847 | 12 | — | 0260-volume.js |
| nearSimple | 19859 | 1 | — | 0260-volume.js |
| shiftSq | 19861 | 1 | — | 0260-volume.js |
| encValues | 19863 | 1 | — | 0260-volume.js |
| encRound | 19865 | 39 | — | 0260-volume.js |
| encRect | 19906 | 33 | — | 0260-volume.js |
| encSum | 19941 | 28 | — | 0260-volume.js |
| encNumeric | 19971 | 6 | — | 0260-volume.js |
| encText | 19978 | 12 | — | 0260-volume.js |
| encExpr | 19992 | 13 | — | 0260-volume.js |
| encIntegral | 20007 | 20 | — | 0260-volume.js |
| encRegion | 20030 | 34 | — | 0260-volume.js |
| computeEnclosed | 20065 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20155 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20156 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20169 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20181 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20202 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20204 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20304 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20377 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20394 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20394 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20396 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20404 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20419 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20427 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20433 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20468 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20478 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20490 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20574 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20580 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20589 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20668 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20670 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20679 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20704 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20735 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20801 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20821 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20834 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20845 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20846 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20852 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20910 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20911 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20911 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20912 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20913 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20914 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20915 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20952 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20966 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20967 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20973 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20997 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21006 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21041 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21048 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21051 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21058 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21076 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21083 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21111 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21117 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21118 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21308 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21321 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21371 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21379 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21395 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21429 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21447 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21448 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21455 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21461 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21473 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21478 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21493 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21512 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21533 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21583 | 10 | — | 0290-3d-plot-1.js |
| labText | 21594 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21597 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21598 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21609 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21624 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21629 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21648 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21663 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21692 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21694 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21696 | 1 | — | 0290-3d-plot-1.js |
| digits | 21698 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21708 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21712 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21719 | 29 | — | 0290-3d-plot-1.js |
| digText | 21749 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21758 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21760 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21762 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21766 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21778 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21858 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21867 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21883 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21890 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22063 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22090 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22119 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22140 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22152 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22165 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22178 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22236 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22239 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22268 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22346 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22377 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22418 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22463 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22470 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22476 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22485 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22490 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22496 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22497 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22498 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22502 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22503 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22504 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22512 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22564 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22588 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22645 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22675 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22708 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22732 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22739 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22798 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22805 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23016 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23035 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23078 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23081 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23082 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23084 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23088 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23094 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23209 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23258 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23278 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23413 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23426 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23483 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23604 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23769 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23812 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24013 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24034 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24036 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24047 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24066 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24097 | 1 | — | 0310-3d-plot-3.js |
| pp | 24099 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24102 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24109 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24119 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24126 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24164 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24204 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24212 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24219 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24249 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24251 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24258 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24275 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24289 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24364 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24479 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24549 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24578 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24631 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24656 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24715 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24727 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24979 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24983 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25770 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25783 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25804 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25835 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26055 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26056 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26058 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26067 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26068 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26070 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26073 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26074 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26080 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26091 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26092 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26105 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26138 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26152 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26172 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26195 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26219 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26239 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26256 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26261 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26267 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26281 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26282 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26299 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26325 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26339 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26363 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26376 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26403 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26947 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26953 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26957 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26958 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26959 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26965 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26984 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27042 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27046 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27052 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27060 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27073 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27278 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27335 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27338 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27341 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27342 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27343 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27369 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27376 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27388 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27397 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27417 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27440 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27446 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27450 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27469 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27507 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27551 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27585 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27587 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27588 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27594 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27596 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27608 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27621 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27633 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27644 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27663 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27676 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27698 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27705 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27717 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27722 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27767 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27795 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27810 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27858 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28106 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28131 | 14 | — | 0380-user-definitions.js |
| noteNames | 28146 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28165 | 8 | — | 0380-user-definitions.js |
| noArgument | 28174 | 1 | — | 0380-user-definitions.js |
| savedForm | 28176 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28181 | 30 | — | 0380-user-definitions.js |
| renameDef | 28215 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28226 | 5 | — | 0380-user-definitions.js |
| defsNow | 28264 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28270 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28286 | 1 | — | 0380-user-definitions.js |
| openDefs | 28287 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28442 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28450 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28469 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28497 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28507 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28508 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28517 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28528 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28538 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28582 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28603 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28615 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28628 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28641 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28642 | 28 | — | 0400-history-search-selection.js |
| selKey | 28675 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28676 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28700 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28725 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28733 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28762 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28769 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28783 | 15 | — | 0400-history-search-selection.js |
| selMore | 28798 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28871 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28876 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28888 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28889 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28905 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28914 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28944 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28958 | 7 | — | 0410-memory-keys.js |
| showMemory | 28965 | 12 | — | 0410-memory-keys.js |
| memOp | 28983 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29003 | 1 | — | 0410-memory-keys.js |
| memRecall | 29012 | 3 | — | 0410-memory-keys.js |
| memAdd | 29017 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29087 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29102 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29119 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29124 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29141 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29151 | 5 | — | 0420-what-is-new.js |
| CARDS | 29158 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29166 | 5 | — | 0420-what-is-new.js |
| closeNews | 29173 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29174 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29218 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29241 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29242 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29245 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29256 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29258 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29286 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29292 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29300 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29305 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29314 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29364 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29366 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29382 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29392 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29402 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29410 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29412 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29433 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29455 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29473 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29482 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29499 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29502 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29508 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29517 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29527 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29538 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29563 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29567 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29574 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29595 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29596 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29610 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29616 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29622 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29637 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29741 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29748 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29776 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29782 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29791 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29798 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29805 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29811 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29816 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29821 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29822 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29823 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29832 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29837 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29848 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29855 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29879 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29882 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29899 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29930 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29940 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29945 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29948 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29951 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29955 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29966 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29985 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30207 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30224 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30226 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30234 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30238 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30245 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30254 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30261 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30268 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30291 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30292 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30296 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30308 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30322 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30384 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30417 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30504 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30517 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30554 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30556 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30558 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30561 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30568 | 1 | — | 0440-everyday-calculations.js |
| grown | 30571 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30573 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30652 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30654 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30693 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30703 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30705 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30705 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30707 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30712 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30718 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30719 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30720 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30722 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30724 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30737 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30741 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30742 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30746 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30805 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30815 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30825 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30923 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30997 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31046 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31123 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31167 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31177 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31237 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31244 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31246 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31266 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31267 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31268 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31270 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31273 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31274 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31320 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31335 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31339 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31345 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31351 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31398 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31414 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31416 | 5 | — | 0460-statistics-1.js |
| statNum | 31422 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31437 | 5 | — | 0460-statistics-1.js |
| statVal | 31446 | 4 | — | 0460-statistics-1.js |
| statPlain | 31458 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31469 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31481 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31493 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31506 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31513 | 4 | — | 0460-statistics-1.js |
| statMedian | 31523 | 1 | — | 0460-statistics-1.js |
| statSum | 31527 | 5 | — | 0460-statistics-1.js |
| statOne | 31533 | 17 | — | 0460-statistics-1.js |
| allSame | 31553 | 1 | — | 0460-statistics-1.js |
| statLine | 31556 | 17 | — | 0460-statistics-1.js |
| statR2 | 31575 | 10 | — | 0460-statistics-1.js |
| statModels | 31586 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31703 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31717 | 1 | — | 0460-statistics-1.js |
| notePut | 31718 | 1 | — | 0460-statistics-1.js |
| noteSum | 31719 | 1 | — | 0460-statistics-1.js |
| cellPut | 31722 | 1 | — | 0460-statistics-1.js |
| cellSum | 31723 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31724 | 21 | — | 0460-statistics-1.js |
| slipKey | 31773 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31775 | 155 | — | 0460-statistics-1.js |
| importDecode | 31947 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31965 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31986 | 7 | — | 0460-statistics-1.js |
| importParse | 31994 | 33 | — | 0460-statistics-1.js |
| importFailText | 32027 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32041 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32056 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32132 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32156 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32162 | 2 | — | 0460-statistics-1.js |
| noteWord | 32166 | 1 | — | 0460-statistics-1.js |
| noteUses | 32168 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32182 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32872 | 9 | — | 0470-statistics-2.js |
| DISTS | 32882 | 7 | — | 0470-statistics-2.js |
| distCheck | 32891 | 7 | — | 0470-statistics-2.js |
| distPdf | 32899 | 14 | — | 0470-statistics-2.js |
| distMoments | 32934 | 7 | — | 0470-statistics-2.js |
| distRange | 32941 | 8 | — | 0470-statistics-2.js |
| distExpr | 32955 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32970 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32990 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33033 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33061 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33077 | 8 | — | 0470-statistics-2.js |
| tickNum | 33085 | 1 | — | 0470-statistics-2.js |
| binStep | 33089 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33100 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33102 | 1 | — | 0470-statistics-2.js |
| statsNow | 33108 | 1 | — | 0470-statistics-2.js |
| statsWith | 33115 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33127 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33150 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33164 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33918 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33924 | 5 | — | 0470-statistics-2.js |
| unitKind | 33942 | 1 | — | 0470-statistics-2.js |
| convUnits | 33945 | 1 | — | 0470-statistics-2.js |
| unitShort | 33947 | 1 | — | 0470-statistics-2.js |
| unitName | 33949 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33951 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33952 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33954 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33956 | 4 | — | 0470-statistics-2.js |
| plainText | 33966 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33968 | 6 | — | 0470-statistics-2.js |
| currencySign | 33975 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33982 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33988 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33990 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33993 | 1 | — | 0470-statistics-2.js |
| unitParts | 33995 | 13 | — | 0470-statistics-2.js |
| unitWords | 34009 | 1 | — | 0470-statistics-2.js |
| unitFind | 34011 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34033 | 33 | — | 0470-statistics-2.js |
| openConverter | 34068 | 5 | — | 0470-statistics-2.js |
| convertPane | 34080 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34087 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34549 | 6 | — | 0480-tools-1.js |
| toolTexts | 34560 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34573 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34582 | 4 | — | 0480-tools-1.js |
| toolMoment | 34591 | 1 | — | 0480-tools-1.js |
| toolCopy | 34592 | 1 | — | 0480-tools-1.js |
| toolKeep | 34593 | 1 | — | 0480-tools-1.js |
| toolMemo | 34595 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34596 | 1 | — | 0480-tools-1.js |
| itApi | 34597 | 8 | — | 0480-tools-1.js |
| loadCAD | 34606 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34612 | 4 | — | 0480-tools-1.js |
| cadApi | 34616 | 12 | — | 0480-tools-1.js |
| openCAD | 34628 | 4 | — | 0480-tools-1.js |
| pickCad | 34634 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34659 | 8 | — | 0480-tools-1.js |
| cadArrived | 34667 | 26 | — | 0480-tools-1.js |
| loadAR | 34694 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34697 | 4 | — | 0480-tools-1.js |
| arApi | 34703 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34710 | 3 | — | 0480-tools-1.js |
| loadTech | 34716 | 4 | — | 0480-tools-1.js |
| jsonOf | 34720 | 1 | — | 0480-tools-1.js |
| techApi | 34721 | 23 | — | 0480-tools-1.js |
| openTech | 34744 | 3 | — | 0480-tools-1.js |
| openToolLine | 34748 | 1 | — | 0480-tools-1.js |
| itKindOf | 34753 | 17 | — | 0480-tools-1.js |
| itWork | 34770 | 4 | — | 0480-tools-1.js |
| itPreview | 34775 | 8 | — | 0480-tools-1.js |
| itCommit | 34784 | 13 | — | 0480-tools-1.js |
| updateItBand | 34800 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34816 | 3 | — | 0480-tools-1.js |
| useTool | 34819 | 12 | — | 0480-tools-1.js |
| toolRow | 34831 | 5 | — | 0480-tools-1.js |
| openTools | 34837 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34905 | 2 | — | 0480-tools-1.js |
| PV | 34908 | 23 | — | 0480-tools-1.js |
| PHYS | 34933 | 146 | — | 0480-tools-1.js |
| typedSig | 35081 | 8 | — | 0480-tools-1.js |
| sigRound | 35093 | 17 | — | 0480-tools-1.js |
| unitShow | 35111 | 1 | — | 0480-tools-1.js |
| supNum | 35112 | 1 | — | 0480-tools-1.js |
| unitDim | 35115 | 8 | — | 0480-tools-1.js |
| closedExpr | 35126 | 1 | — | 0480-tools-1.js |
| physValue | 35127 | 16 | — | 0480-tools-1.js |
| physParse | 35144 | 6 | — | 0480-tools-1.js |
| physAsk | 35163 | 1 | — | 0480-tools-1.js |
| physGate | 35165 | 21 | — | 0480-tools-1.js |
| physSolve | 35186 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35238 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35435 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35436 | 1 | — | 0480-tools-1.js |
| prRng | 35439 | 5 | — | 0480-tools-1.js |
| prGcd | 35444 | 1 | — | 0480-tools-1.js |
| prQ | 35445 | 1 | — | 0480-tools-1.js |
| prQtext | 35446 | 1 | — | 0480-tools-1.js |
| prPoly | 35449 | 9 | — | 0480-tools-1.js |
| prMake | 35459 | 75 | — | 0480-tools-1.js |
| prSteps | 35535 | 1 | — | 0480-tools-1.js |
| prAsk | 35536 | 6 | — | 0480-tools-1.js |
| prAnswer | 35543 | 8 | — | 0480-tools-1.js |
| prParts | 35552 | 7 | — | 0480-tools-1.js |
| prJudge | 35560 | 23 | — | 0480-tools-1.js |
| prHint | 35584 | 11 | — | 0480-tools-1.js |
| prRedo | 35595 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35596 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35597 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35601 | 2 | — | 0480-tools-1.js |
| prIsIT | 35603 | 1 | — | 0480-tools-1.js |
| prSub | 35604 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35605 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35606 | 76 | — | 0480-tools-1.js |
| prAskIT | 35682 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35708 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35720 | 18 | — | 0480-tools-1.js |
| prHintIT | 35739 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35767 | 32 | — | 0480-tools-1.js |
| itGoName | 35915 | 6 | — | 0490-tools-2.js |
| itGo | 35921 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35926 | 23 | — | 0490-tools-2.js |
| openITIndex | 35949 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35963 | 13 | — | 0490-tools-2.js |
| prPrint | 35976 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35986 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36096 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36180 | 1 | — | 0490-tools-2.js |
| cardOf | 36189 | 1 | — | 0490-tools-2.js |
| levelName | 36190 | 1 | — | 0490-tools-2.js |
| openLearn | 36191 | 31 | — | 0490-tools-2.js |
| cardGraph | 36223 | 37 | — | 0490-tools-2.js |
| cardExample | 36264 | 18 | — | 0490-tools-2.js |
| cardSection | 36282 | 1 | — | 0490-tools-2.js |
| symLearned | 36299 | 1 | — | 0490-tools-2.js |
| symDictInto | 36300 | 25 | — | 0490-tools-2.js |
| symExample | 36329 | 7 | — | 0490-tools-2.js |
| symSlider | 36337 | 28 | — | 0490-tools-2.js |
| openSymCard | 36366 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36393 | 33 | — | 0490-tools-2.js |
| openCard | 36427 | 35 | — | 0490-tools-2.js |
| autoArgs | 36463 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36464 | 27 | — | 0490-tools-2.js |
| keyWhere | 36495 | 8 | — | 0490-tools-2.js |
| howShown | 36503 | 1 | — | 0490-tools-2.js |
| howGo | 36504 | 1 | — | 0490-tools-2.js |
| howRow | 36505 | 9 | — | 0490-tools-2.js |
| cardForLine | 36515 | 24 | — | 0490-tools-2.js |
| cardKeys | 36540 | 1 | — | 0490-tools-2.js |
| cardHow | 36545 | 7 | — | 0490-tools-2.js |
| lsE | 36553 | 1 | — | 0490-tools-2.js |
| lsS | 36554 | 1 | — | 0490-tools-2.js |
| ownText | 36556 | 1 | — | 0490-tools-2.js |
| lessonFill | 36567 | 10 | — | 0490-tools-2.js |
| prHow | 36579 | 1 | — | 0490-tools-2.js |
| unitSheet | 36582 | 10 | — | 0490-tools-2.js |
| newestLine | 36595 | 1 | — | 0490-tools-2.js |
| openToolId | 36596 | 1 | — | 0490-tools-2.js |
| open3dTry | 36605 | 7 | — | 0490-tools-2.js |
| needLine | 36612 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36613 | 36 | — | 0490-tools-2.js |
| openAppCard | 36649 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36668 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36673 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36681 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36693 | 8 | — | 0500-lists.js |
| openLists | 36701 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36725 | 2 | — | 0510-result-actions.js |
| copyActs | 36727 | 1 | — | 0510-result-actions.js |
| valueSheet | 36728 | 6 | — | 0510-result-actions.js |
| resultSheet | 36742 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36755 | 7 | — | 0510-result-actions.js |
| keepResult | 36770 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36780 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36956 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37164 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37206 | 1 | — | 0520-settings.js |
| updateChips | 37207 | 12 | — | 0520-settings.js |
| fitBar | 37227 | 6 | — | 0520-settings.js |
| fitEntry | 37252 | 28 | — | 0520-settings.js |
| fieldInSight | 37282 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37292 | 10 | — | 0520-settings.js |
| precisionOther | 37303 | 6 | — | 0520-settings.js |
| cycle | 37309 | 7 | — | 0520-settings.js |
| quickNow | 37320 | 1 | — | 0520-settings.js |
| quickSheet | 37321 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37343 | 6 | — | 0520-settings.js |
| saveSettings | 37354 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37372 | 5 | — | 0530-about.js |
| shareApp | 37378 | 6 | — | 0530-about.js |
| sendFeedback | 37386 | 9 | — | 0530-about.js |
| openAbout | 37395 | 53 | — | 0530-about.js |
| loadLicenses | 37449 | 10 | — | 0530-about.js |
| openLicenses | 37459 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37488 | 1 | — | 0540-pro.js |
| proPrompt | 37494 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37531 | 5 | — | 0540-pro.js |
| openTerms | 37539 | 1 | — | 0540-pro.js |
| cautionLine | 37545 | 4 | — | 0540-pro.js |
| joinSentences | 37550 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37555 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37567 | 1 | — | 0540-pro.js |
| PRO_LINE | 37569 | 24 | — | 0540-pro.js |
| PRO_INFO | 37594 | 32 | — | 0540-pro.js |
| proFeatures | 37630 | 7 | — | 0540-pro.js |
| proIco | 37660 | 6 | — | 0540-pro.js |
| freeFeatures | 37667 | 6 | — | 0540-pro.js |
| openPro | 37673 | 7 | — | 0540-pro.js |
| proStrip | 37684 | 18 | — | 0540-pro.js |
| fillPro | 37702 | 78 | — | 0540-pro.js |
| buyPro | 37780 | 4 | — | 0540-pro.js |
| restorePro | 37784 | 5 | — | 0540-pro.js |
| proChanged | 37790 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37806 | 30 | — | 0550-export.js |
| plainNumber | 37841 | 4 | — | 0550-export.js |
| clearHistImport | 37853 | 4 | histImport | 0550-export.js |
| importHistory | 37857 | 6 | histImport | 0550-export.js |
| csvContext | 37878 | 6 | — | 0550-export.js |
| readContext | 37884 | 13 | — | 0550-export.js |
| mapSnapshot | 37897 | 1 | — | 0550-export.js |
| fitFormOk | 37902 | 1 | — | 0550-export.js |
| histArith | 37903 | 1 | — | 0550-export.js |
| histValueOk | 37904 | 1 | — | 0550-export.js |
| saysExact | 37907 | 1 | — | 0550-export.js |
| keptValueOk | 37908 | 1 | — | 0550-export.js |
| histDec | 37916 | 1 | — | 0550-export.js |
| histKindCell | 37924 | 1 | — | 0550-export.js |
| histValueCell | 37932 | 1 | — | 0550-export.js |
| histSolFits | 37935 | 9 | — | 0550-export.js |
| histValueFits | 37947 | 21 | — | 0550-export.js |
| histToolFromFile | 37972 | 15 | — | 0550-export.js |
| exprForm | 37991 | 1 | — | 0550-export.js |
| histKeyExpr | 37992 | 1 | — | 0550-export.js |
| histFromComma | 37994 | 7 | — | 0550-export.js |
| histFromFile | 38005 | 6 | — | 0550-export.js |
| histExprFromFile | 38014 | 4 | — | 0550-export.js |
| histMinute | 38020 | 1 | — | 0550-export.js |
| histFileSame | 38033 | 23 | — | 0550-export.js |
| histAnswerKey | 38059 | 6 | — | 0550-export.js |
| histSameLine | 38068 | 2 | — | 0550-export.js |
| renumberRead | 38074 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38089 | 6 | — | 0550-export.js |
| parseHistoryFile | 38096 | 98 | — | 0550-export.js |
| histCsvKey | 38219 | 1 | — | 0550-export.js |
| readHistoryFile | 38228 | 85 | histPinned | 0550-export.js |
| historyFileText | 38317 | 1 | — | 0550-export.js |
| exportHistory | 38320 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38344 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38349 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38357 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38367 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38373 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38382 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38400 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38430 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38453 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38465 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38476 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38514 | 7 | — | 0570-back-pause.js |
| resetKeys | 38525 | 5 | — | 0570-back-pause.js |
| resetSheet | 38530 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38555 | 12 | — | 0570-back-pause.js |
| undoReady | 38569 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38573 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38575 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38578 | 7 | — | 0570-back-pause.js |
| resetAll | 38585 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38615 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38624 | 23 | — | 0570-back-pause.js |
| defsOf | 38647 | 1 | — | 0570-back-pause.js |
| namesGone | 38649 | 10 | — | 0570-back-pause.js |
| putBackLater | 38662 | 7 | — | 0570-back-pause.js |
| lostSheet | 38671 | 10 | — | 0570-back-pause.js |
| resetUndo | 38681 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38742 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38751 | 4 | — | 0570-back-pause.js |
| plainObj | 38755 | 1 | — | 0570-back-pause.js |
| keptInner | 38757 | 1 | — | 0570-back-pause.js |
| nameOk | 38759 | 1 | — | 0570-back-pause.js |
| textOk | 38760 | 1 | — | 0570-back-pause.js |
| defVarOk | 38761 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38762 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38765 | 2 | — | 0570-back-pause.js |
| backupValue | 38768 | 57 | — | 0570-back-pause.js |
| backupCheck | 38828 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38877 | 4 | — | 0570-back-pause.js |
| utf8Size | 38902 | 10 | — | 0570-back-pause.js |
| megabytes | 38912 | 1 | — | 0570-back-pause.js |
| groupedInt | 38913 | 1 | — | 0570-back-pause.js |
| backupOver | 38915 | 35 | — | 0570-back-pause.js |
| backupData | 38951 | 24 | — | 0570-back-pause.js |
| backupExport | 38975 | 31 | — | 0570-back-pause.js |
| backupSaved | 39007 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39021 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39039 | 13 | — | 0570-back-pause.js |
| backupArrived | 39053 | 7 | — | 0570-back-pause.js |
| backupSheet | 39061 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39091 | 1 | — | 0570-back-pause.js |
| defineEach | 39093 | 13 | — | 0570-back-pause.js |
| backupApply | 39106 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39157 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39158 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39191 | 3 | — | 0580-boot.js |
| activeSkin | 39194 | 1 | — | 0580-boot.js |
| skinFace | 39196 | 6 | — | 0580-boot.js |
| openSettingAt | 39203 | 8 | — | 0580-boot.js |
| openThemes | 39212 | 5 | — | 0580-boot.js |
| closeSkinTip | 39222 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39223 | 21 | skinTip | 0580-boot.js |
| tellBars | 39247 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39257 | 7 | — | 0580-boot.js |
| addKeyHint | 39265 | 4 | — | 0580-boot.js |
| syncKeyHints | 39269 | 6 | — | 0580-boot.js |
| fitKeyHints | 39277 | 13 | — | 0580-boot.js |
| applyTheme | 39291 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39322 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39347 | 19 | — | 0580-boot.js |
| chooseLanguage | 39369 | 5 | — | 0580-boot.js |
| langAutoLabel | 39375 | 5 | — | 0580-boot.js |
| langAutoNote | 39380 | 1 | — | 0580-boot.js |
| setLanguage | 39381 | 27 | — | 0580-boot.js |
| laterScript | 39437 | 23 | — | 0580-boot.js |
| holdTaps | 39462 | 18 | — | 0580-boot.js |
| readKatex | 39481 | 19 | — | 0580-boot.js |
| wordsMoved | 39504 | 7 | — | 0580-boot.js |
| afterStart | 39511 | 1 | — | 0580-boot.js |
| boot | 39512 | 34 | — | 0580-boot.js |
| startEngine | 39548 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39550 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39596 | 7 | — | 0580-boot.js |
