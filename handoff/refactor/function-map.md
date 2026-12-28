# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,579、ページの関数の一番上の関数 1,817、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24938 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33131 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32149 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26358 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5900 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34054 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24682 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27813 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29952 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15008 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36920 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18390 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27028 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23767 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9886 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21073 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35204 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22760 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21845 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18613 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12410 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23559 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31742 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28242 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19177 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34899 | 146 | tools | 0480-tools-1.js |
| revShells | 17869 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18133 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5196 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15712 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12580 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1936 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2931 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1757 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11628 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1943 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2436 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28423 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8994 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2898 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28536 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32021 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1940 | 60 | 2 | keepLine, releaseKept |
| histSel | 1917 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1945 | 8 | 2 | liveCell, liveCellOff |
| page | 2227 | 8 | 2 | setPage, settingsChanged |
| sugData | 13748 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1919 | 5 | 2 | memAdd, memOp |
| backupTip | 39120 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1917 | 4 | 2 | closeNews, showNews |
| fromBand | 1946 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5822 | 4 | 2 | commit, commitWork |
| stopping | 5822 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39185 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1917 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1945 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2016 | 2 | 2 | autoFold, foldKeys |
| refitT | 908 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 994 | 1 | 2 | openSettings, saveSettings |
| livePending | 1944 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3702 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5822 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13069 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13748 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37814 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38428 | 1 | 2 | fileSaved, saveText |
| S | 957 | 81 | 1 | openSettings |
| NF | 1026 | 46 | 1 | applyNumFmt |
| commaMode | 1026 | 30 | 1 | applyNumFmt |
| engineReady | 3702 | 13 | 1 | tryEngine |
| ansNos | 1775 | 10 | 1 | setAnsNos |
| PRO | 1315 | 6 | 1 | proChanged |
| dualKeys | 2436 | 6 | 1 | applyDualKeys |
| keysFolded | 2480 | 6 | 1 | foldKeys |
| rpnKeys | 2391 | 5 | 1 | buildKeypad |
| histTouching | 1959 | 4 | 1 | histTouchEnd |
| digitsSeen | 29368 | 4 | 1 | digitsMark |
| histReveal | 1949 | 3 | 1 | revealHistLine |
| pinch | 2076 | 3 | 1 | bindPinch |
| engineName | 37326 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1944 | 2 | 1 | showPreview |
| progEl | 2608 | 2 | 1 | progBand |
| rpnEl | 2808 | 2 | 1 | rpnPaint |
| previewTimer | 3702 | 2 | 1 | exprChanged |
| busyTimer | 5822 | 2 | 1 | commitWork |
| flashTimer | 6193 | 2 | 1 | flashRecorded |
| iRad | 16123 | 2 | 1 | computeCurveSolid |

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
| textMax | 886 | 1 | — | 0040-settings.js |
| clampText | 887 | 1 | — | 0040-settings.js |
| textFactor | 888 | 1 | — | 0040-settings.js |
| textScale | 889 | 1 | — | 0040-settings.js |
| histScale | 890 | 1 | — | 0040-settings.js |
| wrapMode | 898 | 1 | — | 0040-settings.js |
| wrapChars | 899 | 1 | — | 0040-settings.js |
| applyWrap | 900 | 5 | — | 0040-settings.js |
| applyTextSize | 909 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 925 | 5 | refitT | 0040-settings.js |
| setTextFactor | 932 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1008 | 4 | — | 0050-number-format.js |
| localeFormat | 1015 | 11 | — | 0050-number-format.js |
| groupLike | 1033 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1048 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1088 | 14 | — | 0050-number-format.js |
| isDigit | 1102 | 1 | — | 0050-number-format.js |
| dotInComma | 1104 | 1 | — | 0050-number-format.js |
| ungroupDots | 1110 | 5 | — | 0050-number-format.js |
| unApart | 1118 | 1 | — | 0050-number-format.js |
| toInternal | 1119 | 12 | — | 0050-number-format.js |
| basedPoint | 1132 | 1 | — | 0050-number-format.js |
| toDisplay | 1137 | 1 | — | 0050-number-format.js |
| answerDisplay | 1139 | 1 | — | 0050-number-format.js |
| withSigns | 1140 | 7 | — | 0050-number-format.js |
| displayed | 1147 | 8 | — | 0050-number-format.js |
| mathSource | 1172 | 13 | — | 0050-number-format.js |
| commaMath | 1186 | 17 | — | 0050-number-format.js |
| decSign | 1204 | 1 | — | 0050-number-format.js |
| digitSpaces | 1216 | 27 | — | 0050-number-format.js |
| groupedRun | 1246 | 11 | — | 0050-number-format.js |
| barsProblem | 1260 | 5 | — | 0050-number-format.js |
| formatProblem | 1266 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1316 | 8 | — | 0060-pro.js |
| proOffered | 1324 | 1 | — | 0060-pro.js |
| hasPro | 1325 | 1 | — | 0060-pro.js |
| proGate | 1396 | 6 | — | 0060-pro.js |
| maxPrecision | 1402 | 1 | — | 0060-pro.js |
| try3dLeft | 1412 | 4 | — | 0060-pro.js |
| can3d | 1416 | 1 | — | 0060-pro.js |
| may3d | 1418 | 1 | — | 0060-pro.js |
| open3dOk | 1420 | 6 | — | 0060-pro.js |
| startTry3d | 1426 | 6 | — | 0060-pro.js |
| endTry3d | 1433 | 7 | — | 0060-pro.js |
| showTry3d | 1440 | 1 | — | 0060-pro.js |
| trycadLeft | 1445 | 1 | — | 0060-pro.js |
| trycadMark | 1449 | 1 | — | 0060-pro.js |
| trycadWasOn | 1450 | 1 | — | 0060-pro.js |
| cadOk | 1451 | 12 | — | 0060-pro.js |
| endTrycad | 1463 | 6 | — | 0060-pro.js |
| left3d | 1471 | 6 | — | 0060-pro.js |
| reviewApi | 1501 | 4 | — | 0060-pro.js |
| reviewRec | 1505 | 1 | — | 0060-pro.js |
| installTime | 1513 | 6 | — | 0060-pro.js |
| reviewWhy | 1520 | 22 | — | 0060-pro.js |
| reviewMoment | 1543 | 6 | — | 0060-pro.js |
| askReview | 1549 | 6 | — | 0060-pro.js |
| reviewNote | 1555 | 1 | — | 0060-pro.js |
| noteUse | 1561 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1566 | 9 | — | 0060-pro.js |
| reviewDone | 1576 | 7 | — | 0060-pro.js |
| decimalsOnly | 1590 | 1 | — | 0060-pro.js |
| withFraction | 1592 | 1 | — | 0060-pro.js |
| optsFor | 1593 | 4 | — | 0060-pro.js |
| addNotes | 1600 | 4 | — | 0060-pro.js |
| exactBeside | 1607 | 4 | — | 0060-pro.js |
| plainerForms | 1611 | 19 | — | 0060-pro.js |
| engineOpts | 1630 | 7 | — | 0060-pro.js |
| timeLimit | 1662 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1680 | 14 | — | 0070-history.js |
| histLineCheck | 1722 | 16 | — | 0070-history.js |
| validAnsNo | 1738 | 1 | — | 0070-history.js |
| histNoOf | 1756 | 1 | — | 0070-history.js |
| numberLines | 1759 | 6 | histNo | 0070-history.js |
| ansSkip | 1774 | 1 | — | 0070-history.js |
| setAnsNos | 1783 | 4 | ansNos | 0070-history.js |
| ansOf | 1789 | 13 | — | 0070-history.js |
| ansFollowHistory | 1804 | 9 | — | 0070-history.js |
| ansOfNow | 1814 | 7 | — | 0070-history.js |
| keepAsAns | 1823 | 15 | — | 0070-history.js |
| ansAgain | 1838 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1861 | 6 | — | 0070-history.js |
| ansNowAt | 1868 | 6 | — | 0070-history.js |
| toAsk | 1889 | 1 | — | 0070-history.js |
| askUses | 1890 | 16 | — | 0070-history.js |
| saveHistoryNow | 1907 | 1 | — | 0070-history.js |
| trimHistory | 1910 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1970 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1976 | 1 | — | 0080-elements-1.js |
| histUser | 1977 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1978 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2004 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2019 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2030 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2052 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2058 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2077 | 1 | — | 0080-elements-1.js |
| pinchApply | 2080 | 9 | — | 0080-elements-1.js |
| freezeLong | 2093 | 9 | — | 0080-elements-1.js |
| thawLong | 2102 | 1 | — | 0080-elements-1.js |
| bindPinch | 2103 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2213 | 1 | — | 0080-elements-1.js |
| makeKey | 2252 | 46 | — | 0080-elements-1.js |
| bindPress | 2301 | 25 | — | 0080-elements-1.js |
| openVarPop | 2329 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2341 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2347 | 1 | — | 0080-elements-1.js |
| symPage | 2351 | 23 | — | 0080-elements-1.js |
| symFields | 2375 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2392 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2438 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2461 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2462 | 12 | — | 0080-elements-1.js |
| foldKeys | 2481 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2497 | 35 | — | 0080-elements-1.js |
| setPage | 2532 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2545 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2558 | 9 | — | 0080-elements-1.js |
| progOn | 2578 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2579 | 4 | — | 0080-elements-1.js |
| progType | 2584 | 7 | — | 0080-elements-1.js |
| progInt | 2592 | 5 | — | 0080-elements-1.js |
| progParts | 2597 | 11 | — | 0080-elements-1.js |
| progBand | 2609 | 10 | progEl | 0080-elements-1.js |
| progSave | 2619 | 1 | — | 0080-elements-1.js |
| rpnClean | 2635 | 10 | — | 0080-elements-1.js |
| rpnItem | 2646 | 8 | — | 0080-elements-1.js |
| rpnLine | 2655 | 1 | — | 0080-elements-1.js |
| rpnFill | 2657 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2664 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2671 | 1 | — | 0080-elements-1.js |
| rpnSave | 2673 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2674 | 1 | — | 0080-elements-1.js |
| rpnKey | 2678 | 7 | — | 0080-elements-1.js |
| rpnArg | 2688 | 14 | — | 0080-elements-1.js |
| rpnWork | 2705 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2715 | 1 | — | 0080-elements-1.js |
| rpnTake | 2716 | 16 | — | 0080-elements-1.js |
| rpnOp | 2732 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2757 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2768 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2779 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2785 | 7 | — | 0080-elements-1.js |
| rpnShown | 2796 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2809 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2838 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2841 | 6 | — | 0080-elements-1.js |
| progRefresh | 2848 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2853 | 37 | — | 0080-elements-1.js |
| offerUndo | 2899 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2904 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2922 | 6 | — | 0080-elements-1.js |
| nfOpts | 2932 | 1 | — | 0080-elements-1.js |
| tgt | 2936 | 1 | — | 0080-elements-1.js |
| boxed | 2936 | 1 | — | 0080-elements-1.js |
| targetChanged | 2939 | 1 | — | 0080-elements-1.js |
| boxSelected | 2941 | 1 | — | 0080-elements-1.js |
| stepOver | 2943 | 1 | — | 0080-elements-1.js |
| insert | 2944 | 34 | — | 0080-elements-1.js |
| naturalKey | 2983 | 17 | — | 0080-elements-1.js |
| naturalMove | 3002 | 11 | — | 0080-elements-1.js |
| mlOn | 3021 | 1 | — | 0080-elements-1.js |
| mlSetup | 3032 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3063 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3065 | 1 | — | 0080-elements-1.js |
| mlFromField | 3069 | 22 | — | 0080-elements-1.js |
| mlPlain | 3091 | 5 | — | 0080-elements-1.js |
| mlChanged | 3098 | 9 | — | 0080-elements-1.js |
| mlText | 3107 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3108 | 2 | — | 0080-elements-1.js |
| mlWords | 3111 | 5 | — | 0080-elements-1.js |
| mlInsert | 3117 | 14 | — | 0080-elements-1.js |
| mlAction | 3132 | 8 | — | 0080-elements-1.js |
| action | 3140 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3230 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3349 | 14 | — | 0080-elements-1.js |
| autosize | 3363 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3385 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3392 | 15 | — | 0080-elements-1.js |
| revealX | 3407 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3430 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3465 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3466 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3502 | 1 | — | 0086-key-modes.js |
| kmParen | 3504 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3510 | 5 | — | 0086-key-modes.js |
| kmBuild | 3515 | 12 | — | 0086-key-modes.js |
| firstModes | 3528 | 5 | — | 0086-key-modes.js |
| kmTitle | 3541 | 1 | — | 0086-key-modes.js |
| kmChoose | 3542 | 5 | — | 0086-key-modes.js |
| kmSet | 3547 | 4 | — | 0086-key-modes.js |
| kmSync | 3552 | 23 | — | 0086-key-modes.js |
| kmLeave | 3576 | 1 | — | 0086-key-modes.js |
| focusExpr | 3577 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3591 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3610 | 9 | — | 0090-elements-2.js |
| givenExpr | 3626 | 44 | — | 0090-elements-2.js |
| stopped | 3671 | 1 | — | 0090-elements-2.js |
| partOnly | 3673 | 14 | — | 0090-elements-2.js |
| leftOver | 3688 | 4 | — | 0090-elements-2.js |
| normalizeField | 3692 | 7 | — | 0090-elements-2.js |
| noteField | 3709 | 9 | — | 0090-elements-2.js |
| stepField | 3718 | 13 | — | 0090-elements-2.js |
| syncTyping | 3733 | 1 | — | 0090-elements-2.js |
| exprChanged | 3734 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3755 | 1 | — | 0090-elements-2.js |
| asRead | 3756 | 1 | — | 0090-elements-2.js |
| treeProblem | 3764 | 28 | — | 0090-elements-2.js |
| isOpen | 3793 | 1 | — | 0090-elements-2.js |
| updateMathView | 3797 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3830 | 9 | — | 0090-elements-2.js |
| mathMarks | 3842 | 9 | — | 0090-elements-2.js |
| naturalSource | 3857 | 8 | — | 0090-elements-2.js |
| revealAt | 3865 | 10 | — | 0090-elements-2.js |
| revealIn | 3876 | 5 | — | 0090-elements-2.js |
| inputNotes | 3927 | 72 | — | 0090-elements-2.js |
| withNotes | 4001 | 10 | — | 0090-elements-2.js |
| previewFor | 4013 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4038 | 9 | — | 0090-elements-2.js |
| previewRefs | 4050 | 9 | — | 0090-elements-2.js |
| stopPreview | 4061 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4062 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4101 | 17 | — | 0090-elements-2.js |
| resultOf | 4120 | 1 | — | 0090-elements-2.js |
| shownText | 4121 | 6 | — | 0090-elements-2.js |
| displayResult | 4127 | 7 | — | 0090-elements-2.js |
| typedAgain | 4138 | 5 | — | 0090-elements-2.js |
| copyResultText | 4143 | 5 | — | 0090-elements-2.js |
| latexOf | 4151 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4185 | 20 | — | 0090-elements-2.js |
| ungroupText | 4207 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4213 | 4 | — | 0090-elements-2.js |
| resultText | 4217 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4228 | 40 | — | 0090-elements-2.js |
| supText | 4281 | 1 | — | 0090-elements-2.js |
| topApprox | 4283 | 13 | — | 0090-elements-2.js |
| answerWords | 4299 | 6 | — | 0090-elements-2.js |
| resultLines | 4306 | 7 | — | 0090-elements-2.js |
| hasUnits | 4314 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4322 | 7 | — | 0090-elements-2.js |
| numberNodes | 4332 | 41 | — | 0090-elements-2.js |
| plainInto | 4374 | 14 | — | 0090-elements-2.js |
| groupText | 4394 | 14 | — | 0090-elements-2.js |
| mathWords | 4412 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4476 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4507 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4544 | 7 | — | 0090-elements-2.js |
| showResult | 4552 | 9 | — | 0090-elements-2.js |
| nearFit | 4561 | 12 | — | 0090-elements-2.js |
| showOnly | 4573 | 20 | — | 0090-elements-2.js |
| showReply | 4593 | 1 | — | 0090-elements-2.js |
| fitLines | 4596 | 37 | — | 0090-elements-2.js |
| isMathWord | 4636 | 1 | — | 0090-elements-2.js |
| mathResult | 4639 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4853 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4854 | 6 | — | 0090-elements-2.js |
| argName | 4940 | 8 | — | 0090-elements-2.js |
| argNames | 4948 | 1 | — | 0090-elements-2.js |
| kindText | 4949 | 7 | — | 0090-elements-2.js |
| localMessage | 4958 | 16 | — | 0090-elements-2.js |
| sayable | 4982 | 1 | — | 0090-elements-2.js |
| POLE | 4983 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4984 | 1 | — | 0090-elements-2.js |
| typedCall | 4986 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4990 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5001 | 1 | — | 0100-giac-1.js |
| casKind | 5005 | 4 | — | 0100-giac-1.js |
| lateReply | 5009 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5011 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5024 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5025 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5035 | 7 | — | 0100-giac-1.js |
| casHint | 5043 | 13 | — | 0100-giac-1.js |
| casLoad | 5059 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5063 | 9 | — | 0100-giac-1.js |
| casFailText | 5074 | 1 | — | 0100-giac-1.js |
| casPlain | 5081 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5082 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5087 | 6 | — | 0100-giac-1.js |
| casChecks | 5096 | 1 | — | 0100-giac-1.js |
| casSame | 5097 | 1 | — | 0100-giac-1.js |
| casClose | 5097 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5098 | 1 | — | 0100-giac-1.js |
| casCheck | 5098 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5105 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5135 | 21 | — | 0100-giac-1.js |
| casAngled | 5161 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5167 | 16 | — | 0100-giac-1.js |
| casSigned | 5186 | 9 | — | 0100-giac-1.js |
| casTry | 5196 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5344 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5367 | 65 | — | 0100-giac-1.js |
| whyNone | 5433 | 6 | — | 0100-giac-1.js |
| topArgs | 5440 | 10 | — | 0100-giac-1.js |
| orderNote | 5452 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5455 | 1 | — | 0100-giac-1.js |
| engineForm | 5456 | 1 | — | 0100-giac-1.js |
| exactAgain | 5467 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5478 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5516 | 15 | — | 0100-giac-1.js |
| quantityName | 5531 | 1 | — | 0100-giac-1.js |
| dimText | 5533 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5545 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5555 | 11 | — | 0100-giac-1.js |
| targetOf | 5567 | 19 | — | 0100-giac-1.js |
| dimSum | 5587 | 1 | — | 0100-giac-1.js |
| powersOf | 5588 | 1 | — | 0100-giac-1.js |
| sourceOf | 5590 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5609 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5610 | 1 | — | 0100-giac-1.js |
| otherKind | 5611 | 1 | — | 0100-giac-1.js |
| nearKind | 5614 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5672 | 25 | — | 0100-giac-1.js |
| showPreview | 5705 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5717 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5718 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5719 | 39 | — | 0100-giac-1.js |
| inchHint | 5761 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5775 | 1 | — | 0100-giac-1.js |
| symbolNote | 5778 | 21 | — | 0100-giac-1.js |
| inNote | 5800 | 4 | — | 0100-giac-1.js |
| inchNote | 5804 | 10 | — | 0100-giac-1.js |
| cutMessage | 5815 | 6 | — | 0100-giac-1.js |
| STARTING | 5822 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5837 | 1 | — | 0100-giac-1.js |
| fieldStep | 5838 | 1 | — | 0100-giac-1.js |
| later | 5839 | 1 | — | 0100-giac-1.js |
| waits | 5840 | 1 | — | 0100-giac-1.js |
| commit | 5861 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5880 | 5 | — | 0100-giac-1.js |
| unanswered | 5887 | 7 | — | 0100-giac-1.js |
| exactCame | 5897 | 3 | — | 0100-giac-1.js |
| commitWork | 5900 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6185 | 1 | — | 0100-giac-1.js |
| keptStale | 6186 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6190 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6194 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6205 | 11 | — | 0100-giac-1.js |
| keepLine | 6216 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6257 | 20 | — | 0100-giac-1.js |
| releaseKept | 6279 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6311 | 1 | — | 0100-giac-1.js |
| keptCut | 6318 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6369 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6394 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6427 | 16 | — | 0100-giac-1.js |
| definitionKept | 6445 | 23 | — | 0100-giac-1.js |
| definitionMade | 6468 | 11 | — | 0100-giac-1.js |
| setInput | 6479 | 12 | — | 0100-giac-1.js |
| hasAns | 6497 | 1 | — | 0110-giac-2.js |
| ansResolved | 6498 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6519 | 7 | — | 0110-giac-2.js |
| announce | 6551 | 7 | — | 0110-giac-2.js |
| formBoxes | 6584 | 1 | — | 0110-giac-2.js |
| cfRow | 6586 | 1 | — | 0110-giac-2.js |
| cfCol | 6587 | 1 | — | 0110-giac-2.js |
| cfOp | 6588 | 1 | — | 0110-giac-2.js |
| cfBig | 6589 | 1 | — | 0110-giac-2.js |
| cfT | 6590 | 1 | — | 0110-giac-2.js |
| cfLbl | 6591 | 1 | — | 0110-giac-2.js |
| textWidth | 6691 | 1 | — | 0110-giac-2.js |
| cfTeX | 6693 | 1 | — | 0110-giac-2.js |
| renderTeX | 6694 | 4 | — | 0110-giac-2.js |
| scanBox | 6702 | 11 | — | 0110-giac-2.js |
| boxText | 6714 | 5 | — | 0110-giac-2.js |
| asUnknown | 6722 | 5 | — | 0110-giac-2.js |
| formUnknown | 6730 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6732 | 9 | — | 0110-giac-2.js |
| formVar | 6742 | 5 | — | 0110-giac-2.js |
| formValue | 6747 | 10 | — | 0110-giac-2.js |
| eqNames | 6758 | 4 | — | 0110-giac-2.js |
| countEq | 6762 | 1 | — | 0110-giac-2.js |
| formProblems | 6764 | 36 | — | 0110-giac-2.js |
| formMissing | 6801 | 9 | — | 0110-giac-2.js |
| openForm | 6811 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6934 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6996 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7020 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7070 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7074 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7109 | 7 | — | 0110-giac-2.js |
| showCellPos | 7116 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7121 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7150 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7160 | 1 | — | 0110-giac-2.js |
| buildEquations | 7161 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7195 | 2 | — | 0110-giac-2.js |
| removeEquation | 7197 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7208 | 6 | — | 0110-giac-2.js |
| eqSide | 7215 | 5 | — | 0110-giac-2.js |
| solveExpr | 7220 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7234 | 4 | — | 0110-giac-2.js |
| closeForm | 7238 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7250 | 4 | — | 0110-giac-2.js |
| focusBox | 7257 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7266 | 11 | — | 0110-giac-2.js |
| formEnter | 7280 | 17 | — | 0110-giac-2.js |
| formChanged | 7297 | 68 | — | 0110-giac-2.js |
| revealResult | 7369 | 14 | — | 0110-giac-2.js |
| formInsert | 7384 | 17 | — | 0110-giac-2.js |
| formCalculate | 7401 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7434 | 8 | — | 0110-giac-2.js |
| formRestore | 7442 | 8 | — | 0110-giac-2.js |
| formRemember | 7451 | 19 | — | 0110-giac-2.js |
| keepDraft | 7473 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7478 | 5 | — | 0110-giac-2.js |
| formStep | 7484 | 14 | — | 0110-giac-2.js |
| formClear | 7498 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7509 | 23 | — | 0110-giac-2.js |
| matrixCells | 7533 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7543 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7556 | 8 | — | 0110-giac-2.js |
| tableIn | 7573 | 18 | — | 0110-giac-2.js |
| splitRow | 7591 | 1 | — | 0110-giac-2.js |
| pasteValue | 7607 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7615 | 10 | — | 0110-giac-2.js |
| pastedValues | 7626 | 7 | — | 0110-giac-2.js |
| pastedCells | 7634 | 8 | — | 0110-giac-2.js |
| pasteText | 7644 | 6 | — | 0110-giac-2.js |
| clipApi | 7653 | 1 | — | 0110-giac-2.js |
| clipShow | 7656 | 4 | — | 0110-giac-2.js |
| clipLook | 7660 | 8 | — | 0110-giac-2.js |
| clipPaste | 7668 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7681 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7750 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7759 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7788 | 27 | — | 0110-giac-2.js |
| parseBlock | 7816 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7830 | 21 | — | 0110-giac-2.js |
| formPaste | 7851 | 28 | — | 0110-giac-2.js |
| splitTop | 7881 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7892 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7935 | 9 | — | 0110-giac-2.js |
| hasX | 7950 | 1 | — | 0110-giac-2.js |
| r6 | 7951 | 1 | — | 0110-giac-2.js |
| eqVars | 7952 | 4 | — | 0110-giac-2.js |
| formGraphable | 7956 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7976 | 12 | — | 0110-giac-2.js |
| around | 7988 | 1 | — | 0110-giac-2.js |
| pairText | 7990 | 1 | — | 0110-giac-2.js |
| formGraph | 7991 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8075 | 11 | — | 0120-giac-3.js |
| plotSystem | 8087 | 15 | — | 0120-giac-3.js |
| matrixRows | 8113 | 15 | — | 0120-giac-3.js |
| graphRoute | 8128 | 39 | — | 0120-giac-3.js |
| graphOf | 8167 | 23 | — | 0120-giac-3.js |
| graphLabel | 8191 | 2 | — | 0120-giac-3.js |
| plottable | 8198 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8207 | 1 | — | 0120-giac-3.js |
| beforeClose | 8209 | 4 | — | 0120-giac-3.js |
| selectBox | 8215 | 17 | — | 0120-giac-3.js |
| firstPart | 8234 | 1 | — | 0120-giac-3.js |
| referenceParts | 8248 | 1 | — | 0120-giac-3.js |
| referenceText | 8249 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8250 | 1 | — | 0120-giac-3.js |
| lineRefs | 8252 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8253 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8280 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8302 | 1 | — | 0120-giac-3.js |
| asValue | 8305 | 1 | — | 0120-giac-3.js |
| refsPut | 8307 | 23 | — | 0120-giac-3.js |
| putAns | 8336 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8347 | 1 | — | 0120-giac-3.js |
| isOwnName | 8358 | 1 | — | 0120-giac-3.js |
| ansApart | 8359 | 1 | — | 0120-giac-3.js |
| ansFixed | 8360 | 12 | — | 0120-giac-3.js |
| ansNot | 8372 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8386 | 1 | — | 0120-giac-3.js |
| hasConstant | 8419 | 4 | — | 0120-giac-3.js |
| rowValue | 8424 | 9 | — | 0120-giac-3.js |
| wrapValue | 8438 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8441 | 7 | — | 0120-giac-3.js |
| roundHowText | 8449 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8455 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8461 | 1 | — | 0120-giac-3.js |
| sureZeros | 8466 | 6 | — | 0120-giac-3.js |
| endsOf | 8473 | 4 | — | 0120-giac-3.js |
| farFrom | 8478 | 8 | — | 0120-giac-3.js |
| halfUlp | 8487 | 1 | — | 0120-giac-3.js |
| keptValue | 8495 | 11 | — | 0120-giac-3.js |
| applyUnc | 8508 | 1 | — | 0120-giac-3.js |
| settlePM | 8513 | 1 | — | 0120-giac-3.js |
| settleUnc | 8518 | 24 | — | 0120-giac-3.js |
| pmRight | 8559 | 1 | — | 0120-giac-3.js |
| lossKind | 8560 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8575 | 1 | — | 0120-giac-3.js |
| lossFound | 8579 | 18 | — | 0120-giac-3.js |
| settleLoss | 8599 | 35 | — | 0120-giac-3.js |
| lossPreview | 8636 | 6 | — | 0120-giac-3.js |
| decParts | 8644 | 1 | — | 0120-giac-3.js |
| sigDigits | 8646 | 1 | — | 0120-giac-3.js |
| roundSig | 8648 | 1 | — | 0120-giac-3.js |
| decAgree | 8650 | 1 | — | 0120-giac-3.js |
| curPrecision | 8652 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8656 | 1 | — | 0120-giac-3.js |
| ansBack | 8672 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8689 | 1 | — | 0120-giac-3.js |
| bigGet | 8695 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8698 | 1 | — | 0120-giac-3.js |
| bigTried | 8699 | 1 | — | 0120-giac-3.js |
| hpGet | 8700 | 1 | — | 0120-giac-3.js |
| selUnc | 8704 | 5 | — | 0120-giac-3.js |
| lineUsable | 8710 | 1 | — | 0120-giac-3.js |
| refApprox | 8712 | 7 | — | 0120-giac-3.js |
| refineRefs | 8723 | 36 | — | 0120-giac-3.js |
| askExact | 8769 | 8 | — | 0120-giac-3.js |
| askValue | 8777 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8793 | 23 | — | 0120-giac-3.js |
| knowSure | 8818 | 26 | — | 0120-giac-3.js |
| sureRefs | 8845 | 6 | — | 0120-giac-3.js |
| lineAgain | 8856 | 1 | — | 0120-giac-3.js |
| ungrouped | 8857 | 1 | — | 0120-giac-3.js |
| bigExact | 8858 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8899 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8911 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8917 | 4 | — | 0120-giac-3.js |
| insertResult | 8922 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8961 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8970 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8972 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8978 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8979 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8987 | 1 | — | 0120-giac-3.js |
| renderHistory | 8995 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9034 | 6 | — | 0120-giac-3.js |
| drawOlder | 9040 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9058 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9062 | 12 | — | 0120-giac-3.js |
| historyItem | 9075 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9138 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9164 | 16 | — | 0120-giac-3.js |
| oneItems | 9187 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9188 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9189 | 11 | — | 0120-giac-3.js |
| oneLines | 9200 | 14 | — | 0120-giac-3.js |
| edgeFade | 9216 | 6 | — | 0120-giac-3.js |
| fadeSel | 9226 | 1 | — | 0120-giac-3.js |
| fadesIn | 9227 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9240 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9253 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9284 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9336 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9337 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9345 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9380 | 1 | — | 0120-giac-3.js |
| historyMenu | 9381 | 93 | — | 0120-giac-3.js |
| functionOfX | 9476 | 8 | — | 0120-giac-3.js |
| outerParens | 9485 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9500 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9559 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9569 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9581 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9596 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9601 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9614 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9616 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9629 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9632 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9653 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9659 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9660 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9667 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9697 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9698 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9702 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9720 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9838 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9886 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10077 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10139 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10174 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10195 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11309 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11323 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11326 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11332 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11333 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11354 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11355 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11367 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11377 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11439 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11479 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11612 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11654 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11661 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11662 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11674 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11675 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11676 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11677 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11683 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11709 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11723 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11730 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11746 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11815 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11857 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11866 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11875 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11884 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11894 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11910 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11918 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11924 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11940 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11945 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11957 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11958 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11960 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11963 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11969 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11982 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11983 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11985 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11992 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12013 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12024 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12035 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12056 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12066 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12076 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12083 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12091 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12092 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12141 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12145 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12155 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12204 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12222 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12223 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12224 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12225 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12228 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12233 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12240 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12243 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12256 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12258 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12269 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12277 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12305 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12307 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12321 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12337 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12371 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12385 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12392 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12393 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12405 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12410 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12572 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12582 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12600 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12609 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12630 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12636 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12657 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12663 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12673 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12688 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12720 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12725 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12764 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12794 | 4 | — | 0150-a-line-of-the.js |
| layers | 12798 | 17 | — | 0150-a-line-of-the.js |
| panel | 12817 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12862 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12937 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12945 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12962 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13013 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13043 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13070 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13075 | 14 | — | 0160-examples.js |
| runStarter | 13089 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13099 | 1 | — | 0160-examples.js |
| useExample | 13241 | 4 | — | 0160-examples.js |
| openExamples | 13245 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13281 | 8 | — | 0170-catalogs.js |
| readCatalog | 13296 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13362 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13370 | 7 | — | 0170-catalogs.js |
| catName | 13418 | 1 | — | 0170-catalogs.js |
| openCatalog | 13588 | 67 | — | 0170-catalogs.js |
| localName | 13660 | 8 | — | 0170-catalogs.js |
| catalogRow | 13668 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13708 | 6 | — | 0170-catalogs.js |
| argSep | 13716 | 1 | — | 0170-catalogs.js |
| syntaxText | 13717 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13728 | 4 | — | 0170-catalogs.js |
| useItem | 13732 | 5 | — | 0170-catalogs.js |
| unitText | 13775 | 5 | — | 0170-catalogs.js |
| loadSugData | 13780 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13787 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13815 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13831 | 15 | — | 0170-catalogs.js |
| unitsIn | 13848 | 14 | — | 0170-catalogs.js |
| unitNote | 13862 | 1 | — | 0170-catalogs.js |
| conversionChips | 13902 | 13 | — | 0170-catalogs.js |
| nameChips | 13917 | 40 | — | 0170-catalogs.js |
| unitCategory | 13958 | 4 | — | 0170-catalogs.js |
| showSuggest | 13962 | 11 | — | 0170-catalogs.js |
| applySuggest | 13974 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14001 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14043 | 62 | — | 0170-catalogs.js |
| argContext | 14111 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14129 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14166 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14198 | 1 | — | 0180-plot.js |
| topParts | 14200 | 12 | — | 0180-plot.js |
| topEquals | 14213 | 9 | — | 0180-plot.js |
| polarText | 14223 | 1 | — | 0180-plot.js |
| lineItems | 14225 | 28 | — | 0180-plot.js |
| equal2dKey | 14257 | 1 | — | 0180-plot.js |
| equal2dFor | 14258 | 9 | — | 0180-plot.js |
| plotItems | 14267 | 7 | — | 0180-plot.js |
| itemDefines | 14277 | 1 | — | 0180-plot.js |
| boxKind | 14292 | 1 | — | 0180-plot.js |
| tRange | 14294 | 1 | — | 0180-plot.js |
| sampleCurve | 14296 | 28 | — | 0180-plot.js |
| marchCells | 14326 | 48 | — | 0180-plot.js |
| gridAxis | 14374 | 1 | — | 0180-plot.js |
| computeImplicit | 14376 | 50 | — | 0180-plot.js |
| implicitWindow | 14427 | 8 | — | 0180-plot.js |
| shownExpr | 14438 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14450 | 1 | — | 0190-sliders.js |
| fkLetters | 14453 | 4 | — | 0190-sliders.js |
| sliderLetters | 14457 | 10 | — | 0190-sliders.js |
| withSliders | 14468 | 4 | — | 0190-sliders.js |
| sliderOf | 14475 | 9 | — | 0190-sliders.js |
| sliderSet | 14484 | 5 | — | 0190-sliders.js |
| sliderValues | 14489 | 5 | — | 0190-sliders.js |
| sliderShown | 14494 | 1 | — | 0190-sliders.js |
| sliderBox | 14497 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14625 | 22 | — | 0190-sliders.js |
| sliderGif | 14649 | 39 | — | 0190-sliders.js |
| frameWithBand | 14689 | 12 | — | 0190-sliders.js |
| closedCurve | 14703 | 6 | — | 0190-sliders.js |
| selfCrossings | 14715 | 35 | — | 0190-sliders.js |
| crossesItself | 14750 | 40 | — | 0190-sliders.js |
| polarCover | 14799 | 42 | — | 0190-sliders.js |
| overlapShare | 14841 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14881 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14912 | 1 | — | 0190-sliders.js |
| curveValue | 14913 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14934 | 23 | — | 0190-sliders.js |
| computeCurves | 14957 | 12 | — | 0190-sliders.js |
| curvesBox | 14970 | 8 | — | 0190-sliders.js |
| drawCurves | 14978 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14998 | 10 | — | 0190-sliders.js |
| openPlot | 15008 | 213 | — | 0190-sliders.js |
| openPlotWith | 15229 | 30 | — | 0190-sliders.js |
| askEngine | 15264 | 4 | — | 0190-sliders.js |
| askNumber | 15273 | 4 | — | 0190-sliders.js |
| askText | 15279 | 1 | — | 0190-sliders.js |
| withoutC | 15283 | 8 | — | 0190-sliders.js |
| applyPending | 15292 | 45 | — | 0190-sliders.js |
| compute | 15337 | 98 | — | 0190-sliders.js |
| autoView | 15435 | 50 | — | 0190-sliders.js |
| ctlRoom | 15486 | 4 | — | 0190-sliders.js |
| withoutRoom | 15491 | 5 | — | 0190-sliders.js |
| gifRoom | 15497 | 5 | — | 0190-sliders.js |
| niceStep | 15502 | 6 | — | 0190-sliders.js |
| fmt | 15509 | 7 | — | 0190-sliders.js |
| gridValues | 15518 | 8 | — | 0190-sliders.js |
| viewOk | 15527 | 4 | — | 0190-sliders.js |
| draw | 15531 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15642 | 27 | — | 0190-sliders.js |
| shortValue | 15671 | 10 | — | 0190-sliders.js |
| zoom | 15681 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15712 | 134 | — | 0190-sliders.js |
| showPoint | 15846 | 22 | — | 0190-sliders.js |
| setItems | 15869 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15901 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15949 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15950 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15955 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15971 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15975 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15976 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15991 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16020 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16034 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16059 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16121 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16126 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16127 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16133 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16145 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16159 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16165 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16174 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16200 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16218 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16242 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16254 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16263 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16276 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16296 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16319 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16329 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16343 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16369 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16371 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16377 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16399 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16401 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16421 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16444 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16450 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16457 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16479 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16510 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16516 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16526 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16558 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16578 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16580 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16590 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16608 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16616 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16623 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16640 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16652 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16665 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16667 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16672 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16678 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16679 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16681 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16682 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16689 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16699 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16707 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16759 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16780 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16785 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16793 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16808 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16840 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16909 | 65 | — | 0230-area.js |
| syncAreaBox | 16975 | 8 | — | 0230-area.js |
| setAreaOpen | 16985 | 11 | — | 0230-area.js |
| revToggled | 16998 | 11 | — | 0230-area.js |
| revFailed | 17017 | 6 | — | 0230-area.js |
| revLit | 17023 | 1 | — | 0230-area.js |
| revTo3d | 17024 | 25 | — | 0230-area.js |
| revHint | 17051 | 13 | — | 0230-area.js |
| revReady | 17066 | 7 | — | 0230-area.js |
| buildShapes | 17077 | 27 | — | 0230-area.js |
| buildShapes2d | 17104 | 1 | — | 0230-area.js |
| drawShape2d | 17107 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17119 | 23 | — | 0230-area.js |
| areaG | 17142 | 1 | — | 0230-area.js |
| areaTyped | 17146 | 1 | — | 0230-area.js |
| areaPairChanged | 17147 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17219 | 16 | — | 0230-area.js |
| findCrossings | 17239 | 44 | — | 0230-area.js |
| crossingsOver | 17286 | 12 | — | 0230-area.js |
| short | 17299 | 1 | — | 0230-area.js |
| splitRoots | 17301 | 8 | — | 0230-area.js |
| computeArea | 17312 | 12 | — | 0230-area.js |
| areaNotDrawn | 17325 | 10 | — | 0230-area.js |
| areaKey | 17336 | 4 | — | 0230-area.js |
| showAreaMode | 17340 | 7 | — | 0230-area.js |
| setAreaMode | 17347 | 11 | — | 0230-area.js |
| revealArea | 17359 | 9 | — | 0230-area.js |
| computeAreaOnly | 17369 | 95 | — | 0230-area.js |
| seriesY | 17466 | 11 | — | 0230-area.js |
| drawArea | 17477 | 88 | — | 0230-area.js |
| fmtK | 17566 | 5 | — | 0230-area.js |
| revState | 17572 | 4 | — | 0230-area.js |
| revUndoable | 17576 | 12 | — | 0230-area.js |
| revRestore | 17588 | 7 | — | 0230-area.js |
| revOpen | 17596 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17615 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17616 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17618 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17623 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17635 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17638 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17651 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17666 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17715 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17722 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17729 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17740 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17763 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17784 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17798 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17808 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17812 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17867 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17869 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18015 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18042 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18133 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18279 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18311 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18324 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18340 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18341 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18343 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18355 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18368 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18375 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18379 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18390 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18596 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18613 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18779 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18797 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18800 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18824 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18844 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18851 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18876 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18889 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18955 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19068 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19103 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19116 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19146 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19168 | 1 | — | 0260-volume.js |
| shapeTo3d | 19170 | 7 | — | 0260-volume.js |
| buildVolume3d | 19177 | 146 | — | 0260-volume.js |
| volumeAuto | 19325 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19337 | 7 | — | 0260-volume.js |
| drawSphere | 19346 | 26 | — | 0260-volume.js |
| clearVolume | 19373 | 8 | — | 0260-volume.js |
| setVolumeShade | 19383 | 15 | — | 0260-volume.js |
| solidNow | 19406 | 7 | — | 0260-volume.js |
| showSolidValues | 19413 | 17 | — | 0260-volume.js |
| solidRefresh | 19431 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19436 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19443 | 30 | — | 0260-volume.js |
| volumeSetup | 19474 | 10 | — | 0260-volume.js |
| realRegion | 19494 | 10 | — | 0260-volume.js |
| findRealRegion | 19504 | 58 | — | 0260-volume.js |
| signChanges | 19563 | 9 | — | 0260-volume.js |
| polar | 19572 | 1 | — | 0260-volume.js |
| regionExpr | 19575 | 6 | — | 0260-volume.js |
| regionNumeric | 19583 | 10 | — | 0260-volume.js |
| regionDigits | 19594 | 1 | — | 0260-volume.js |
| regionExact | 19600 | 1 | — | 0260-volume.js |
| regionIntegral | 19603 | 8 | — | 0260-volume.js |
| aboutValue | 19612 | 1 | — | 0260-volume.js |
| computeVolume | 19615 | 32 | — | 0260-volume.js |
| encOffer | 19650 | 9 | — | 0260-volume.js |
| computeSurface | 19661 | 71 | — | 0260-volume.js |
| encD | 19755 | 1 | — | 0260-volume.js |
| encGrid | 19757 | 5 | — | 0260-volume.js |
| encParts | 19763 | 22 | — | 0260-volume.js |
| encEdge | 19787 | 14 | — | 0260-volume.js |
| nearSimples | 19802 | 12 | — | 0260-volume.js |
| nearSimple | 19814 | 1 | — | 0260-volume.js |
| shiftSq | 19816 | 1 | — | 0260-volume.js |
| encValues | 19818 | 1 | — | 0260-volume.js |
| encRound | 19820 | 39 | — | 0260-volume.js |
| encRect | 19861 | 33 | — | 0260-volume.js |
| encSum | 19896 | 28 | — | 0260-volume.js |
| encNumeric | 19926 | 6 | — | 0260-volume.js |
| encText | 19933 | 12 | — | 0260-volume.js |
| encExpr | 19947 | 13 | — | 0260-volume.js |
| encIntegral | 19962 | 20 | — | 0260-volume.js |
| encRegion | 19985 | 34 | — | 0260-volume.js |
| computeEnclosed | 20020 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20110 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20111 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20124 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20136 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20157 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20159 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20259 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20332 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20349 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20349 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20351 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20359 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20374 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20382 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20388 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20423 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20433 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20445 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20529 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20535 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20544 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20623 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20625 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20634 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20659 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20690 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20756 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20776 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20789 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20800 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20801 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20807 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20865 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20866 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20866 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20867 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20868 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20869 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20870 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20907 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20921 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20922 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20928 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20952 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20961 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20996 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21003 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21006 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21013 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21031 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21038 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21066 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21072 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21073 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21263 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21276 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21326 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21334 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21350 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21384 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21402 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21403 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21410 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21416 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21428 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21433 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21448 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21467 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21488 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21538 | 10 | — | 0290-3d-plot-1.js |
| labText | 21549 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21552 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21553 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21564 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21579 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21584 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21603 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21618 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21647 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21649 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21651 | 1 | — | 0290-3d-plot-1.js |
| digits | 21653 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21663 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21667 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21674 | 29 | — | 0290-3d-plot-1.js |
| digText | 21704 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21713 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21715 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21717 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21721 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21733 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21813 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21822 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21838 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21845 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22018 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22045 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22074 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22095 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22107 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22120 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22133 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22191 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22194 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22223 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22301 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22332 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22373 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22418 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22425 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22431 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22440 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22445 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22451 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22452 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22453 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22457 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22458 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22459 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22467 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22519 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22543 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22600 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22630 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22663 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22687 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22694 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22753 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22760 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22971 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22990 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23033 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23036 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23037 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23039 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23043 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23049 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23164 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23213 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23233 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23368 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23381 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23438 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23559 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23724 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23767 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23968 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23989 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23991 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24002 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24021 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24052 | 1 | — | 0310-3d-plot-3.js |
| pp | 24054 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24057 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24064 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24074 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24081 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24119 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24159 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24167 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24174 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24204 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24206 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24213 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24230 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24244 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24319 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24434 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24504 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24533 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24586 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24611 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24670 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24682 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24934 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24938 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25725 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25738 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25759 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25790 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26010 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26011 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26013 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26022 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26023 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26025 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26028 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26029 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26035 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26046 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26047 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26060 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26093 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26107 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26127 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26150 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26174 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26194 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26211 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26216 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26222 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26236 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26237 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26254 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26280 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26294 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26318 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26331 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26358 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26902 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26908 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26912 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26913 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26914 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26920 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26939 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26997 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27001 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27007 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27015 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27028 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27233 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27290 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27293 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27296 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27297 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27298 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27324 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27331 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27343 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27352 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27372 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27395 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27401 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27405 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27424 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27462 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27506 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27540 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27542 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27543 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27549 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27551 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27563 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27576 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27588 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27599 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27618 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27631 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27653 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27660 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27672 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27677 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27722 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27750 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27765 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27813 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28061 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28086 | 14 | — | 0380-user-definitions.js |
| noteNames | 28101 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28120 | 8 | — | 0380-user-definitions.js |
| noArgument | 28129 | 1 | — | 0380-user-definitions.js |
| savedForm | 28131 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28136 | 30 | — | 0380-user-definitions.js |
| renameDef | 28170 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28181 | 5 | — | 0380-user-definitions.js |
| defsNow | 28219 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28225 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28241 | 1 | — | 0380-user-definitions.js |
| openDefs | 28242 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28397 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28405 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28424 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28452 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28462 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28463 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28472 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28483 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28493 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28537 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28558 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28570 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28583 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28596 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28597 | 28 | — | 0400-history-search-selection.js |
| selKey | 28630 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28631 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28655 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28680 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28688 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28717 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28724 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28738 | 15 | — | 0400-history-search-selection.js |
| selMore | 28753 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28826 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28831 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28843 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28844 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28860 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28869 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28899 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28913 | 7 | — | 0410-memory-keys.js |
| showMemory | 28920 | 12 | — | 0410-memory-keys.js |
| memOp | 28938 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28958 | 1 | — | 0410-memory-keys.js |
| memRecall | 28967 | 3 | — | 0410-memory-keys.js |
| memAdd | 28972 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29043 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29054 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29068 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29085 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29090 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29107 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29117 | 5 | — | 0420-what-is-new.js |
| CARDS | 29124 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29133 | 5 | — | 0420-what-is-new.js |
| closeNews | 29140 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29141 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29185 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29208 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29209 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29212 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29223 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29225 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29253 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29259 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29267 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29272 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29281 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29331 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29333 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29349 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29359 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29369 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29377 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29379 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29400 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29422 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29440 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29449 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29466 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29469 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29475 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29484 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29494 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29505 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29530 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29534 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29541 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29562 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29563 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29577 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29583 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29589 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29604 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29708 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29715 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29743 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29749 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29758 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29765 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29772 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29778 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29783 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29788 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29789 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29790 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29799 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29804 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29815 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29822 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29846 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29849 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29866 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29897 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29907 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29912 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29915 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29918 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29922 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29933 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29952 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30174 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30191 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30193 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30201 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30205 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30212 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30221 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30228 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30235 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30258 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30259 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30263 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30275 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30289 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30351 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30384 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30471 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30484 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30521 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30523 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30525 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30528 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30535 | 1 | — | 0440-everyday-calculations.js |
| grown | 30538 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30540 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30619 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30621 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30660 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30672 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30672 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30676 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30679 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30683 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30683 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30685 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30686 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30687 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30689 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30691 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30713 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30772 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30782 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30792 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30890 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30964 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31013 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31090 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31134 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31144 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31204 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31211 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31213 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31233 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31234 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31235 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31237 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31240 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31241 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31287 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31302 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31306 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31312 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31318 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31365 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31381 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31383 | 5 | — | 0460-statistics-1.js |
| statNum | 31389 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31404 | 5 | — | 0460-statistics-1.js |
| statVal | 31413 | 4 | — | 0460-statistics-1.js |
| statPlain | 31425 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31436 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31448 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31460 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31473 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31480 | 4 | — | 0460-statistics-1.js |
| statMedian | 31490 | 1 | — | 0460-statistics-1.js |
| statSum | 31494 | 5 | — | 0460-statistics-1.js |
| statOne | 31500 | 17 | — | 0460-statistics-1.js |
| allSame | 31520 | 1 | — | 0460-statistics-1.js |
| statLine | 31523 | 17 | — | 0460-statistics-1.js |
| statR2 | 31542 | 10 | — | 0460-statistics-1.js |
| statModels | 31553 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31670 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31684 | 1 | — | 0460-statistics-1.js |
| notePut | 31685 | 1 | — | 0460-statistics-1.js |
| noteSum | 31686 | 1 | — | 0460-statistics-1.js |
| cellPut | 31689 | 1 | — | 0460-statistics-1.js |
| cellSum | 31690 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31691 | 21 | — | 0460-statistics-1.js |
| slipKey | 31740 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31742 | 155 | — | 0460-statistics-1.js |
| importDecode | 31914 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31932 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31953 | 7 | — | 0460-statistics-1.js |
| importParse | 31961 | 33 | — | 0460-statistics-1.js |
| importFailText | 31994 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32008 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32023 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32099 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32123 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32129 | 2 | — | 0460-statistics-1.js |
| noteWord | 32133 | 1 | — | 0460-statistics-1.js |
| noteUses | 32135 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32149 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32839 | 9 | — | 0470-statistics-2.js |
| DISTS | 32849 | 7 | — | 0470-statistics-2.js |
| distCheck | 32858 | 7 | — | 0470-statistics-2.js |
| distPdf | 32866 | 14 | — | 0470-statistics-2.js |
| distMoments | 32901 | 7 | — | 0470-statistics-2.js |
| distRange | 32908 | 8 | — | 0470-statistics-2.js |
| distExpr | 32922 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32937 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32957 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33000 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33028 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33044 | 8 | — | 0470-statistics-2.js |
| tickNum | 33052 | 1 | — | 0470-statistics-2.js |
| binStep | 33056 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33067 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33069 | 1 | — | 0470-statistics-2.js |
| statsNow | 33075 | 1 | — | 0470-statistics-2.js |
| statsWith | 33082 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33094 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33117 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33131 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33885 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33891 | 5 | — | 0470-statistics-2.js |
| unitKind | 33909 | 1 | — | 0470-statistics-2.js |
| convUnits | 33912 | 1 | — | 0470-statistics-2.js |
| unitShort | 33914 | 1 | — | 0470-statistics-2.js |
| unitName | 33916 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33918 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33919 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33921 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33923 | 4 | — | 0470-statistics-2.js |
| plainText | 33933 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33935 | 6 | — | 0470-statistics-2.js |
| currencySign | 33942 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33949 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33955 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33957 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33960 | 1 | — | 0470-statistics-2.js |
| unitParts | 33962 | 13 | — | 0470-statistics-2.js |
| unitWords | 33976 | 1 | — | 0470-statistics-2.js |
| unitFind | 33978 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34000 | 33 | — | 0470-statistics-2.js |
| openConverter | 34035 | 5 | — | 0470-statistics-2.js |
| convertPane | 34047 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34054 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34516 | 6 | — | 0480-tools-1.js |
| toolTexts | 34527 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34540 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34549 | 4 | — | 0480-tools-1.js |
| toolMoment | 34558 | 1 | — | 0480-tools-1.js |
| toolCopy | 34559 | 1 | — | 0480-tools-1.js |
| toolKeep | 34560 | 1 | — | 0480-tools-1.js |
| toolMemo | 34562 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34563 | 1 | — | 0480-tools-1.js |
| itApi | 34564 | 8 | — | 0480-tools-1.js |
| loadCAD | 34573 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34579 | 4 | — | 0480-tools-1.js |
| cadApi | 34583 | 12 | — | 0480-tools-1.js |
| openCAD | 34595 | 4 | — | 0480-tools-1.js |
| pickCad | 34601 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34626 | 8 | — | 0480-tools-1.js |
| cadArrived | 34634 | 26 | — | 0480-tools-1.js |
| loadAR | 34661 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34664 | 4 | — | 0480-tools-1.js |
| arApi | 34670 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34677 | 3 | — | 0480-tools-1.js |
| loadTech | 34683 | 4 | — | 0480-tools-1.js |
| jsonOf | 34687 | 1 | — | 0480-tools-1.js |
| techApi | 34688 | 23 | — | 0480-tools-1.js |
| openTech | 34711 | 3 | — | 0480-tools-1.js |
| openToolLine | 34715 | 1 | — | 0480-tools-1.js |
| itKindOf | 34720 | 17 | — | 0480-tools-1.js |
| itWork | 34737 | 4 | — | 0480-tools-1.js |
| itPreview | 34742 | 8 | — | 0480-tools-1.js |
| itCommit | 34751 | 13 | — | 0480-tools-1.js |
| updateItBand | 34767 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34783 | 3 | — | 0480-tools-1.js |
| useTool | 34786 | 11 | — | 0480-tools-1.js |
| toolRow | 34797 | 5 | — | 0480-tools-1.js |
| openTools | 34803 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34871 | 2 | — | 0480-tools-1.js |
| PV | 34874 | 23 | — | 0480-tools-1.js |
| PHYS | 34899 | 146 | — | 0480-tools-1.js |
| typedSig | 35047 | 8 | — | 0480-tools-1.js |
| sigRound | 35059 | 17 | — | 0480-tools-1.js |
| unitShow | 35077 | 1 | — | 0480-tools-1.js |
| supNum | 35078 | 1 | — | 0480-tools-1.js |
| unitDim | 35081 | 8 | — | 0480-tools-1.js |
| closedExpr | 35092 | 1 | — | 0480-tools-1.js |
| physValue | 35093 | 16 | — | 0480-tools-1.js |
| physParse | 35110 | 6 | — | 0480-tools-1.js |
| physAsk | 35129 | 1 | — | 0480-tools-1.js |
| physGate | 35131 | 21 | — | 0480-tools-1.js |
| physSolve | 35152 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35204 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35401 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35402 | 1 | — | 0480-tools-1.js |
| prRng | 35405 | 5 | — | 0480-tools-1.js |
| prGcd | 35410 | 1 | — | 0480-tools-1.js |
| prQ | 35411 | 1 | — | 0480-tools-1.js |
| prQtext | 35412 | 1 | — | 0480-tools-1.js |
| prPoly | 35415 | 9 | — | 0480-tools-1.js |
| prMake | 35425 | 75 | — | 0480-tools-1.js |
| prSteps | 35501 | 1 | — | 0480-tools-1.js |
| prAsk | 35502 | 6 | — | 0480-tools-1.js |
| prAnswer | 35509 | 8 | — | 0480-tools-1.js |
| prParts | 35518 | 7 | — | 0480-tools-1.js |
| prJudge | 35526 | 23 | — | 0480-tools-1.js |
| prHint | 35550 | 11 | — | 0480-tools-1.js |
| prRedo | 35561 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35562 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35563 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35567 | 2 | — | 0480-tools-1.js |
| prIsIT | 35569 | 1 | — | 0480-tools-1.js |
| prSub | 35570 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35571 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35572 | 76 | — | 0480-tools-1.js |
| prAskIT | 35648 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35674 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35686 | 18 | — | 0480-tools-1.js |
| prHintIT | 35705 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35733 | 32 | — | 0480-tools-1.js |
| itGoName | 35881 | 6 | — | 0490-tools-2.js |
| itGo | 35887 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35892 | 23 | — | 0490-tools-2.js |
| openITIndex | 35915 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35929 | 13 | — | 0490-tools-2.js |
| prPrint | 35942 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35952 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36062 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36146 | 1 | — | 0490-tools-2.js |
| cardOf | 36155 | 1 | — | 0490-tools-2.js |
| levelName | 36156 | 1 | — | 0490-tools-2.js |
| openLearn | 36157 | 31 | — | 0490-tools-2.js |
| cardGraph | 36189 | 37 | — | 0490-tools-2.js |
| cardExample | 36230 | 18 | — | 0490-tools-2.js |
| cardSection | 36248 | 1 | — | 0490-tools-2.js |
| symLearned | 36265 | 1 | — | 0490-tools-2.js |
| symDictInto | 36266 | 25 | — | 0490-tools-2.js |
| symExample | 36295 | 7 | — | 0490-tools-2.js |
| symSlider | 36303 | 28 | — | 0490-tools-2.js |
| openSymCard | 36332 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36359 | 33 | — | 0490-tools-2.js |
| openCard | 36393 | 34 | — | 0490-tools-2.js |
| autoArgs | 36428 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36429 | 27 | — | 0490-tools-2.js |
| keyWhere | 36460 | 8 | — | 0490-tools-2.js |
| howShown | 36468 | 1 | — | 0490-tools-2.js |
| howGo | 36469 | 1 | — | 0490-tools-2.js |
| howRow | 36470 | 9 | — | 0490-tools-2.js |
| cardForLine | 36480 | 24 | — | 0490-tools-2.js |
| cardKeys | 36505 | 1 | — | 0490-tools-2.js |
| cardHow | 36510 | 7 | — | 0490-tools-2.js |
| lsE | 36518 | 1 | — | 0490-tools-2.js |
| lsS | 36519 | 1 | — | 0490-tools-2.js |
| ownText | 36521 | 1 | — | 0490-tools-2.js |
| lessonFill | 36532 | 10 | — | 0490-tools-2.js |
| prHow | 36544 | 1 | — | 0490-tools-2.js |
| unitSheet | 36547 | 10 | — | 0490-tools-2.js |
| newestLine | 36560 | 1 | — | 0490-tools-2.js |
| openToolId | 36561 | 1 | — | 0490-tools-2.js |
| open3dTry | 36569 | 7 | — | 0490-tools-2.js |
| needLine | 36576 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36577 | 36 | — | 0490-tools-2.js |
| openAppCard | 36613 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36632 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36637 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36645 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36657 | 8 | — | 0500-lists.js |
| openLists | 36665 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36689 | 2 | — | 0510-result-actions.js |
| copyActs | 36691 | 1 | — | 0510-result-actions.js |
| valueSheet | 36692 | 6 | — | 0510-result-actions.js |
| resultSheet | 36706 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36719 | 7 | — | 0510-result-actions.js |
| keepResult | 36734 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36744 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36920 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37128 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37170 | 1 | — | 0520-settings.js |
| updateChips | 37171 | 12 | — | 0520-settings.js |
| fitBar | 37191 | 6 | — | 0520-settings.js |
| fitEntry | 37216 | 28 | — | 0520-settings.js |
| fieldInSight | 37246 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37256 | 10 | — | 0520-settings.js |
| precisionOther | 37267 | 6 | — | 0520-settings.js |
| cycle | 37273 | 7 | — | 0520-settings.js |
| quickNow | 37284 | 1 | — | 0520-settings.js |
| quickSheet | 37285 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37307 | 6 | — | 0520-settings.js |
| saveSettings | 37318 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37336 | 5 | — | 0530-about.js |
| shareApp | 37342 | 6 | — | 0530-about.js |
| sendFeedback | 37350 | 9 | — | 0530-about.js |
| openAbout | 37359 | 53 | — | 0530-about.js |
| loadLicenses | 37413 | 10 | — | 0530-about.js |
| openLicenses | 37423 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37452 | 1 | — | 0540-pro.js |
| proPrompt | 37458 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37495 | 5 | — | 0540-pro.js |
| openTerms | 37503 | 1 | — | 0540-pro.js |
| cautionLine | 37509 | 4 | — | 0540-pro.js |
| joinSentences | 37514 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37519 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37531 | 1 | — | 0540-pro.js |
| PRO_LINE | 37533 | 24 | — | 0540-pro.js |
| PRO_INFO | 37558 | 32 | — | 0540-pro.js |
| proFeatures | 37594 | 7 | — | 0540-pro.js |
| proIco | 37624 | 6 | — | 0540-pro.js |
| freeFeatures | 37631 | 6 | — | 0540-pro.js |
| openPro | 37637 | 7 | — | 0540-pro.js |
| proStrip | 37648 | 18 | — | 0540-pro.js |
| fillPro | 37666 | 78 | — | 0540-pro.js |
| buyPro | 37744 | 4 | — | 0540-pro.js |
| restorePro | 37748 | 5 | — | 0540-pro.js |
| proChanged | 37754 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37770 | 30 | — | 0550-export.js |
| plainNumber | 37805 | 4 | — | 0550-export.js |
| clearHistImport | 37817 | 4 | histImport | 0550-export.js |
| importHistory | 37821 | 6 | histImport | 0550-export.js |
| csvContext | 37842 | 6 | — | 0550-export.js |
| readContext | 37848 | 13 | — | 0550-export.js |
| mapSnapshot | 37861 | 1 | — | 0550-export.js |
| fitFormOk | 37866 | 1 | — | 0550-export.js |
| histArith | 37867 | 1 | — | 0550-export.js |
| histValueOk | 37868 | 1 | — | 0550-export.js |
| saysExact | 37871 | 1 | — | 0550-export.js |
| keptValueOk | 37872 | 1 | — | 0550-export.js |
| histDec | 37880 | 1 | — | 0550-export.js |
| histKindCell | 37888 | 1 | — | 0550-export.js |
| histValueCell | 37896 | 1 | — | 0550-export.js |
| histSolFits | 37899 | 9 | — | 0550-export.js |
| histValueFits | 37911 | 21 | — | 0550-export.js |
| histToolFromFile | 37936 | 15 | — | 0550-export.js |
| exprForm | 37955 | 1 | — | 0550-export.js |
| histKeyExpr | 37956 | 1 | — | 0550-export.js |
| histFromComma | 37958 | 7 | — | 0550-export.js |
| histFromFile | 37969 | 6 | — | 0550-export.js |
| histExprFromFile | 37978 | 4 | — | 0550-export.js |
| histMinute | 37984 | 1 | — | 0550-export.js |
| histFileSame | 37997 | 23 | — | 0550-export.js |
| histAnswerKey | 38023 | 6 | — | 0550-export.js |
| histSameLine | 38032 | 2 | — | 0550-export.js |
| renumberRead | 38038 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38053 | 6 | — | 0550-export.js |
| parseHistoryFile | 38060 | 98 | — | 0550-export.js |
| histCsvKey | 38183 | 1 | — | 0550-export.js |
| readHistoryFile | 38192 | 85 | histPinned | 0550-export.js |
| historyFileText | 38281 | 1 | — | 0550-export.js |
| exportHistory | 38284 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38308 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38313 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38321 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38331 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38337 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38346 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38364 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38394 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38417 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38429 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38440 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38478 | 7 | — | 0570-back-pause.js |
| resetKeys | 38489 | 5 | — | 0570-back-pause.js |
| resetSheet | 38494 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38519 | 12 | — | 0570-back-pause.js |
| undoReady | 38533 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38537 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38539 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38542 | 7 | — | 0570-back-pause.js |
| resetAll | 38549 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38579 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38588 | 23 | — | 0570-back-pause.js |
| defsOf | 38611 | 1 | — | 0570-back-pause.js |
| namesGone | 38613 | 10 | — | 0570-back-pause.js |
| putBackLater | 38626 | 7 | — | 0570-back-pause.js |
| lostSheet | 38635 | 10 | — | 0570-back-pause.js |
| resetUndo | 38645 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38706 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38715 | 4 | — | 0570-back-pause.js |
| plainObj | 38719 | 1 | — | 0570-back-pause.js |
| keptInner | 38721 | 1 | — | 0570-back-pause.js |
| nameOk | 38723 | 1 | — | 0570-back-pause.js |
| textOk | 38724 | 1 | — | 0570-back-pause.js |
| defVarOk | 38725 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38726 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38729 | 2 | — | 0570-back-pause.js |
| backupValue | 38732 | 57 | — | 0570-back-pause.js |
| backupCheck | 38792 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38841 | 4 | — | 0570-back-pause.js |
| utf8Size | 38866 | 10 | — | 0570-back-pause.js |
| megabytes | 38876 | 1 | — | 0570-back-pause.js |
| groupedInt | 38877 | 1 | — | 0570-back-pause.js |
| backupOver | 38879 | 35 | — | 0570-back-pause.js |
| backupData | 38915 | 24 | — | 0570-back-pause.js |
| backupExport | 38939 | 31 | — | 0570-back-pause.js |
| backupSaved | 38971 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38985 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39003 | 13 | — | 0570-back-pause.js |
| backupArrived | 39017 | 7 | — | 0570-back-pause.js |
| backupSheet | 39025 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39055 | 1 | — | 0570-back-pause.js |
| defineEach | 39057 | 13 | — | 0570-back-pause.js |
| backupApply | 39070 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39121 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39122 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39155 | 3 | — | 0580-boot.js |
| activeSkin | 39158 | 1 | — | 0580-boot.js |
| skinFace | 39160 | 6 | — | 0580-boot.js |
| openSettingAt | 39167 | 8 | — | 0580-boot.js |
| openThemes | 39176 | 5 | — | 0580-boot.js |
| closeSkinTip | 39186 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39187 | 21 | skinTip | 0580-boot.js |
| tellBars | 39211 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39221 | 7 | — | 0580-boot.js |
| addKeyHint | 39229 | 4 | — | 0580-boot.js |
| syncKeyHints | 39233 | 6 | — | 0580-boot.js |
| fitKeyHints | 39241 | 13 | — | 0580-boot.js |
| applyTheme | 39255 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39286 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39311 | 19 | — | 0580-boot.js |
| chooseLanguage | 39333 | 5 | — | 0580-boot.js |
| langAutoLabel | 39339 | 5 | — | 0580-boot.js |
| langAutoNote | 39344 | 1 | — | 0580-boot.js |
| setLanguage | 39345 | 25 | — | 0580-boot.js |
| laterScript | 39398 | 23 | — | 0580-boot.js |
| holdTaps | 39423 | 18 | — | 0580-boot.js |
| readKatex | 39442 | 19 | — | 0580-boot.js |
| afterStart | 39462 | 1 | — | 0580-boot.js |
| boot | 39463 | 33 | — | 0580-boot.js |
| startEngine | 39498 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39500 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39546 | 7 | — | 0580-boot.js |
