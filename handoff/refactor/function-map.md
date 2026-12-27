# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,019、ページの関数の一番上の関数 1,784、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24570 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32684 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31700 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25987 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5704 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33594 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24314 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27441 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29507 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14653 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36447 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18016 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26656 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23399 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9659 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20705 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34739 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22392 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21477 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18239 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23191 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12092 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31296 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27838 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18803 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34436 | 146 | tools | 0480-tools-1.js |
| revShells | 17495 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17759 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5017 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15357 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12261 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11401 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28019 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8775 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28132 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31572 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13403 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38640 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5633 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5633 | 3 | 2 | commit, commitWork |
| skinTip | 38705 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5633 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12750 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13403 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37338 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37948 | 1 | 2 | fileSaved, saveText |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3577 | 11 | 1 | startEngine |
| ansNos | 1702 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2362 | 6 | 1 | applyDualKeys |
| keysFolded | 2406 | 6 | 1 | foldKeys |
| rpnKeys | 2317 | 5 | 1 | buildKeypad |
| histTouching | 1885 | 4 | 1 | histTouchEnd |
| digitsSeen | 28929 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36852 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5633 | 2 | 1 | commitWork |
| flashTimer | 5998 | 2 | 1 | flashRecorded |
| iRad | 15763 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1589 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1607 | 14 | — | 0070-history.js |
| histLineCheck | 1649 | 16 | — | 0070-history.js |
| validAnsNo | 1665 | 1 | — | 0070-history.js |
| histNoOf | 1683 | 1 | — | 0070-history.js |
| numberLines | 1686 | 6 | histNo | 0070-history.js |
| ansSkip | 1701 | 1 | — | 0070-history.js |
| setAnsNos | 1710 | 4 | ansNos | 0070-history.js |
| ansOf | 1716 | 13 | — | 0070-history.js |
| ansFollowHistory | 1731 | 9 | — | 0070-history.js |
| ansOfNow | 1741 | 7 | — | 0070-history.js |
| keepAsAns | 1750 | 15 | — | 0070-history.js |
| ansAgain | 1765 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1788 | 6 | — | 0070-history.js |
| ansNowAt | 1795 | 6 | — | 0070-history.js |
| toAsk | 1816 | 1 | — | 0070-history.js |
| askUses | 1817 | 16 | — | 0070-history.js |
| saveHistoryNow | 1834 | 1 | — | 0070-history.js |
| trimHistory | 1837 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1896 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1902 | 1 | — | 0080-elements-1.js |
| histUser | 1903 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1904 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1930 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1945 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1956 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1978 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1984 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2003 | 1 | — | 0080-elements-1.js |
| pinchApply | 2006 | 9 | — | 0080-elements-1.js |
| freezeLong | 2019 | 9 | — | 0080-elements-1.js |
| thawLong | 2028 | 1 | — | 0080-elements-1.js |
| bindPinch | 2029 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2139 | 1 | — | 0080-elements-1.js |
| makeKey | 2178 | 46 | — | 0080-elements-1.js |
| bindPress | 2227 | 25 | — | 0080-elements-1.js |
| openVarPop | 2255 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2267 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2273 | 1 | — | 0080-elements-1.js |
| symPage | 2277 | 23 | — | 0080-elements-1.js |
| symFields | 2301 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2318 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2364 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2387 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2388 | 12 | — | 0080-elements-1.js |
| foldKeys | 2407 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2423 | 35 | — | 0080-elements-1.js |
| setPage | 2458 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2471 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2484 | 9 | — | 0080-elements-1.js |
| progOn | 2504 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2505 | 4 | — | 0080-elements-1.js |
| progType | 2510 | 7 | — | 0080-elements-1.js |
| progInt | 2518 | 5 | — | 0080-elements-1.js |
| progParts | 2523 | 11 | — | 0080-elements-1.js |
| progBand | 2535 | 10 | progEl | 0080-elements-1.js |
| progSave | 2545 | 1 | — | 0080-elements-1.js |
| rpnClean | 2561 | 10 | — | 0080-elements-1.js |
| rpnItem | 2572 | 8 | — | 0080-elements-1.js |
| rpnLine | 2581 | 1 | — | 0080-elements-1.js |
| rpnFill | 2583 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2590 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2597 | 1 | — | 0080-elements-1.js |
| rpnSave | 2599 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2600 | 1 | — | 0080-elements-1.js |
| rpnKey | 2604 | 7 | — | 0080-elements-1.js |
| rpnArg | 2614 | 14 | — | 0080-elements-1.js |
| rpnWork | 2631 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2641 | 1 | — | 0080-elements-1.js |
| rpnTake | 2642 | 16 | — | 0080-elements-1.js |
| rpnOp | 2658 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2683 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2694 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2705 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2711 | 7 | — | 0080-elements-1.js |
| rpnShown | 2722 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2735 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2764 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2767 | 6 | — | 0080-elements-1.js |
| progRefresh | 2774 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2779 | 37 | — | 0080-elements-1.js |
| offerUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2830 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2848 | 6 | — | 0080-elements-1.js |
| nfOpts | 2858 | 1 | — | 0080-elements-1.js |
| tgt | 2862 | 1 | — | 0080-elements-1.js |
| boxed | 2862 | 1 | — | 0080-elements-1.js |
| targetChanged | 2865 | 1 | — | 0080-elements-1.js |
| boxSelected | 2867 | 1 | — | 0080-elements-1.js |
| stepOver | 2869 | 1 | — | 0080-elements-1.js |
| insert | 2870 | 34 | — | 0080-elements-1.js |
| naturalKey | 2909 | 17 | — | 0080-elements-1.js |
| naturalMove | 2928 | 11 | — | 0080-elements-1.js |
| mlOn | 2947 | 1 | — | 0080-elements-1.js |
| mlSetup | 2958 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2989 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2991 | 1 | — | 0080-elements-1.js |
| mlFromField | 2995 | 22 | — | 0080-elements-1.js |
| mlPlain | 3017 | 5 | — | 0080-elements-1.js |
| mlChanged | 3024 | 9 | — | 0080-elements-1.js |
| mlText | 3033 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3034 | 2 | — | 0080-elements-1.js |
| mlWords | 3037 | 5 | — | 0080-elements-1.js |
| mlInsert | 3043 | 14 | — | 0080-elements-1.js |
| mlAction | 3058 | 8 | — | 0080-elements-1.js |
| action | 3066 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3156 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3275 | 14 | — | 0080-elements-1.js |
| autosize | 3289 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3311 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3318 | 15 | — | 0080-elements-1.js |
| revealX | 3333 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3356 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3391 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3392 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3428 | 1 | — | 0086-key-modes.js |
| kmParen | 3430 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3436 | 5 | — | 0086-key-modes.js |
| kmBuild | 3441 | 12 | — | 0086-key-modes.js |
| firstModes | 3454 | 5 | — | 0086-key-modes.js |
| kmTitle | 3459 | 1 | — | 0086-key-modes.js |
| kmChoose | 3460 | 5 | — | 0086-key-modes.js |
| kmSet | 3465 | 4 | — | 0086-key-modes.js |
| kmSync | 3470 | 23 | — | 0086-key-modes.js |
| kmLeave | 3494 | 1 | — | 0086-key-modes.js |
| focusExpr | 3495 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3509 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3528 | 9 | — | 0090-elements-2.js |
| givenExpr | 3544 | 23 | — | 0090-elements-2.js |
| normalizeField | 3567 | 7 | — | 0090-elements-2.js |
| noteField | 3584 | 9 | — | 0090-elements-2.js |
| stepField | 3593 | 13 | — | 0090-elements-2.js |
| syncTyping | 3608 | 1 | — | 0090-elements-2.js |
| exprChanged | 3609 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3630 | 1 | — | 0090-elements-2.js |
| asRead | 3631 | 1 | — | 0090-elements-2.js |
| treeProblem | 3633 | 23 | — | 0090-elements-2.js |
| isOpen | 3657 | 1 | — | 0090-elements-2.js |
| updateMathView | 3661 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3694 | 9 | — | 0090-elements-2.js |
| mathMarks | 3706 | 9 | — | 0090-elements-2.js |
| naturalSource | 3719 | 8 | — | 0090-elements-2.js |
| revealAt | 3727 | 10 | — | 0090-elements-2.js |
| revealIn | 3738 | 5 | — | 0090-elements-2.js |
| inputNotes | 3789 | 72 | — | 0090-elements-2.js |
| withNotes | 3863 | 10 | — | 0090-elements-2.js |
| previewFor | 3875 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3900 | 9 | — | 0090-elements-2.js |
| previewRefs | 3912 | 9 | — | 0090-elements-2.js |
| runPreview | 3921 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3960 | 17 | — | 0090-elements-2.js |
| resultOf | 3979 | 1 | — | 0090-elements-2.js |
| shownText | 3980 | 6 | — | 0090-elements-2.js |
| displayResult | 3986 | 7 | — | 0090-elements-2.js |
| copyResultText | 3995 | 5 | — | 0090-elements-2.js |
| latexOf | 4003 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4037 | 20 | — | 0090-elements-2.js |
| ungroupText | 4059 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4065 | 4 | — | 0090-elements-2.js |
| resultText | 4069 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4080 | 40 | — | 0090-elements-2.js |
| supText | 4133 | 1 | — | 0090-elements-2.js |
| topApprox | 4135 | 13 | — | 0090-elements-2.js |
| answerWords | 4151 | 6 | — | 0090-elements-2.js |
| resultLines | 4158 | 7 | — | 0090-elements-2.js |
| hasUnits | 4166 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4172 | 7 | — | 0090-elements-2.js |
| numberNodes | 4182 | 41 | — | 0090-elements-2.js |
| plainInto | 4224 | 14 | — | 0090-elements-2.js |
| groupText | 4244 | 14 | — | 0090-elements-2.js |
| mathWords | 4262 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4326 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4357 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4394 | 7 | — | 0090-elements-2.js |
| showResult | 4401 | 20 | — | 0090-elements-2.js |
| showReply | 4421 | 1 | — | 0090-elements-2.js |
| fitLines | 4424 | 33 | — | 0090-elements-2.js |
| isMathWord | 4460 | 1 | — | 0090-elements-2.js |
| mathResult | 4463 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4674 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4675 | 6 | — | 0090-elements-2.js |
| argName | 4761 | 8 | — | 0090-elements-2.js |
| argNames | 4769 | 1 | — | 0090-elements-2.js |
| kindText | 4770 | 7 | — | 0090-elements-2.js |
| localMessage | 4779 | 16 | — | 0090-elements-2.js |
| sayable | 4803 | 1 | — | 0090-elements-2.js |
| POLE | 4804 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4805 | 1 | — | 0090-elements-2.js |
| typedCall | 4807 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4811 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4822 | 1 | — | 0100-giac-1.js |
| casKind | 4826 | 4 | — | 0100-giac-1.js |
| lateReply | 4830 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4832 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4845 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4846 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4856 | 7 | — | 0100-giac-1.js |
| casHint | 4864 | 13 | — | 0100-giac-1.js |
| casLoad | 4880 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4884 | 9 | — | 0100-giac-1.js |
| casFailText | 4895 | 1 | — | 0100-giac-1.js |
| casPlain | 4902 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4903 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4908 | 6 | — | 0100-giac-1.js |
| casChecks | 4917 | 1 | — | 0100-giac-1.js |
| casSame | 4918 | 1 | — | 0100-giac-1.js |
| casClose | 4918 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4919 | 1 | — | 0100-giac-1.js |
| casCheck | 4919 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4926 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4956 | 21 | — | 0100-giac-1.js |
| casAngled | 4982 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4988 | 16 | — | 0100-giac-1.js |
| casSigned | 5007 | 9 | — | 0100-giac-1.js |
| casTry | 5017 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5165 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5188 | 64 | — | 0100-giac-1.js |
| whyNone | 5253 | 6 | — | 0100-giac-1.js |
| topArgs | 5260 | 10 | — | 0100-giac-1.js |
| orderNote | 5272 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5275 | 1 | — | 0100-giac-1.js |
| engineForm | 5276 | 1 | — | 0100-giac-1.js |
| exactAgain | 5287 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5298 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5336 | 15 | — | 0100-giac-1.js |
| quantityName | 5351 | 1 | — | 0100-giac-1.js |
| dimText | 5353 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5365 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5375 | 11 | — | 0100-giac-1.js |
| targetOf | 5386 | 19 | — | 0100-giac-1.js |
| dimSum | 5406 | 1 | — | 0100-giac-1.js |
| powersOf | 5407 | 1 | — | 0100-giac-1.js |
| sourceOf | 5409 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5428 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5429 | 1 | — | 0100-giac-1.js |
| otherKind | 5430 | 1 | — | 0100-giac-1.js |
| nearKind | 5433 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5483 | 25 | — | 0100-giac-1.js |
| showPreview | 5516 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5528 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5529 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5530 | 39 | — | 0100-giac-1.js |
| inchHint | 5572 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5586 | 1 | — | 0100-giac-1.js |
| symbolNote | 5589 | 21 | — | 0100-giac-1.js |
| inNote | 5611 | 4 | — | 0100-giac-1.js |
| inchNote | 5615 | 10 | — | 0100-giac-1.js |
| cutMessage | 5626 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5648 | 1 | — | 0100-giac-1.js |
| fieldStep | 5649 | 1 | — | 0100-giac-1.js |
| later | 5650 | 1 | — | 0100-giac-1.js |
| waits | 5651 | 1 | — | 0100-giac-1.js |
| commit | 5672 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5691 | 7 | — | 0100-giac-1.js |
| exactCame | 5701 | 3 | — | 0100-giac-1.js |
| commitWork | 5704 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5990 | 1 | — | 0100-giac-1.js |
| keptStale | 5991 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5995 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5999 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6009 | 12 | — | 0100-giac-1.js |
| keepLine | 6021 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6062 | 20 | — | 0100-giac-1.js |
| releaseKept | 6084 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6116 | 1 | — | 0100-giac-1.js |
| keptCut | 6123 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6174 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6199 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6231 | 16 | — | 0100-giac-1.js |
| definitionMade | 6247 | 27 | — | 0100-giac-1.js |
| setInput | 6274 | 12 | — | 0100-giac-1.js |
| hasAns | 6292 | 1 | — | 0110-giac-2.js |
| ansResolved | 6293 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6314 | 7 | — | 0110-giac-2.js |
| announce | 6346 | 7 | — | 0110-giac-2.js |
| formBoxes | 6379 | 1 | — | 0110-giac-2.js |
| cfRow | 6381 | 1 | — | 0110-giac-2.js |
| cfCol | 6382 | 1 | — | 0110-giac-2.js |
| cfOp | 6383 | 1 | — | 0110-giac-2.js |
| cfBig | 6384 | 1 | — | 0110-giac-2.js |
| cfT | 6385 | 1 | — | 0110-giac-2.js |
| cfLbl | 6386 | 1 | — | 0110-giac-2.js |
| textWidth | 6486 | 1 | — | 0110-giac-2.js |
| cfTeX | 6488 | 1 | — | 0110-giac-2.js |
| renderTeX | 6489 | 4 | — | 0110-giac-2.js |
| scanBox | 6497 | 11 | — | 0110-giac-2.js |
| boxText | 6509 | 5 | — | 0110-giac-2.js |
| asUnknown | 6517 | 5 | — | 0110-giac-2.js |
| formUnknown | 6525 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6527 | 9 | — | 0110-giac-2.js |
| formVar | 6537 | 5 | — | 0110-giac-2.js |
| formValue | 6542 | 10 | — | 0110-giac-2.js |
| eqNames | 6553 | 4 | — | 0110-giac-2.js |
| countEq | 6557 | 1 | — | 0110-giac-2.js |
| formProblems | 6559 | 36 | — | 0110-giac-2.js |
| formMissing | 6596 | 9 | — | 0110-giac-2.js |
| openForm | 6606 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6729 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6791 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6815 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6865 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6869 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6904 | 7 | — | 0110-giac-2.js |
| showCellPos | 6911 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6916 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6945 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6955 | 1 | — | 0110-giac-2.js |
| buildEquations | 6956 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6990 | 2 | — | 0110-giac-2.js |
| removeEquation | 6992 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7003 | 6 | — | 0110-giac-2.js |
| eqSide | 7010 | 5 | — | 0110-giac-2.js |
| solveExpr | 7015 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7029 | 4 | — | 0110-giac-2.js |
| closeForm | 7033 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7045 | 4 | — | 0110-giac-2.js |
| focusBox | 7052 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7061 | 11 | — | 0110-giac-2.js |
| formEnter | 7075 | 17 | — | 0110-giac-2.js |
| formChanged | 7092 | 68 | — | 0110-giac-2.js |
| revealResult | 7164 | 14 | — | 0110-giac-2.js |
| formInsert | 7179 | 17 | — | 0110-giac-2.js |
| formCalculate | 7196 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7229 | 8 | — | 0110-giac-2.js |
| formRestore | 7237 | 8 | — | 0110-giac-2.js |
| formRemember | 7246 | 19 | — | 0110-giac-2.js |
| keepDraft | 7268 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7273 | 5 | — | 0110-giac-2.js |
| formStep | 7279 | 14 | — | 0110-giac-2.js |
| formClear | 7293 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7304 | 23 | — | 0110-giac-2.js |
| matrixCells | 7328 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7338 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7351 | 8 | — | 0110-giac-2.js |
| tableIn | 7368 | 18 | — | 0110-giac-2.js |
| splitRow | 7386 | 1 | — | 0110-giac-2.js |
| pasteValue | 7402 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7410 | 10 | — | 0110-giac-2.js |
| pastedValues | 7421 | 7 | — | 0110-giac-2.js |
| pastedCells | 7429 | 8 | — | 0110-giac-2.js |
| pasteText | 7439 | 6 | — | 0110-giac-2.js |
| clipApi | 7448 | 1 | — | 0110-giac-2.js |
| clipShow | 7451 | 4 | — | 0110-giac-2.js |
| clipLook | 7455 | 8 | — | 0110-giac-2.js |
| clipPaste | 7463 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7476 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7545 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7554 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7583 | 27 | — | 0110-giac-2.js |
| parseBlock | 7611 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7625 | 21 | — | 0110-giac-2.js |
| formPaste | 7646 | 28 | — | 0110-giac-2.js |
| splitTop | 7676 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7687 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7730 | 9 | — | 0110-giac-2.js |
| hasX | 7745 | 1 | — | 0110-giac-2.js |
| r6 | 7746 | 1 | — | 0110-giac-2.js |
| eqVars | 7747 | 4 | — | 0110-giac-2.js |
| formGraphable | 7751 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7771 | 12 | — | 0110-giac-2.js |
| around | 7783 | 1 | — | 0110-giac-2.js |
| pairText | 7784 | 1 | — | 0110-giac-2.js |
| formGraph | 7785 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7869 | 11 | — | 0120-giac-3.js |
| plotSystem | 7881 | 15 | — | 0120-giac-3.js |
| matrixRows | 7907 | 15 | — | 0120-giac-3.js |
| graphRoute | 7922 | 39 | — | 0120-giac-3.js |
| graphOf | 7961 | 23 | — | 0120-giac-3.js |
| graphLabel | 7985 | 2 | — | 0120-giac-3.js |
| plottable | 7992 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8001 | 1 | — | 0120-giac-3.js |
| beforeClose | 8003 | 4 | — | 0120-giac-3.js |
| selectBox | 8009 | 17 | — | 0120-giac-3.js |
| firstPart | 8028 | 1 | — | 0120-giac-3.js |
| referenceParts | 8042 | 1 | — | 0120-giac-3.js |
| referenceText | 8043 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8044 | 1 | — | 0120-giac-3.js |
| lineRefs | 8046 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8047 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8074 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8096 | 1 | — | 0120-giac-3.js |
| asValue | 8099 | 1 | — | 0120-giac-3.js |
| refsPut | 8101 | 23 | — | 0120-giac-3.js |
| putAns | 8130 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8141 | 1 | — | 0120-giac-3.js |
| isOwnName | 8152 | 1 | — | 0120-giac-3.js |
| ansApart | 8153 | 1 | — | 0120-giac-3.js |
| ansFixed | 8154 | 12 | — | 0120-giac-3.js |
| ansNot | 8166 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8180 | 1 | — | 0120-giac-3.js |
| hasConstant | 8213 | 4 | — | 0120-giac-3.js |
| rowValue | 8218 | 9 | — | 0120-giac-3.js |
| insertText | 8231 | 1 | — | 0120-giac-3.js |
| wrapValue | 8232 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8235 | 7 | — | 0120-giac-3.js |
| roundHowText | 8243 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8249 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8255 | 1 | — | 0120-giac-3.js |
| sureZeros | 8260 | 5 | — | 0120-giac-3.js |
| farFrom | 8266 | 8 | — | 0120-giac-3.js |
| halfUlp | 8275 | 1 | — | 0120-giac-3.js |
| keptValue | 8283 | 10 | — | 0120-giac-3.js |
| applyUnc | 8295 | 1 | — | 0120-giac-3.js |
| settlePM | 8300 | 1 | — | 0120-giac-3.js |
| settleUnc | 8305 | 23 | — | 0120-giac-3.js |
| pmRight | 8345 | 1 | — | 0120-giac-3.js |
| lossKind | 8346 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8361 | 1 | — | 0120-giac-3.js |
| lossFound | 8365 | 18 | — | 0120-giac-3.js |
| settleLoss | 8385 | 35 | — | 0120-giac-3.js |
| lossPreview | 8422 | 6 | — | 0120-giac-3.js |
| decParts | 8430 | 1 | — | 0120-giac-3.js |
| sigDigits | 8432 | 1 | — | 0120-giac-3.js |
| roundSig | 8434 | 1 | — | 0120-giac-3.js |
| decAgree | 8436 | 1 | — | 0120-giac-3.js |
| curPrecision | 8438 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8442 | 1 | — | 0120-giac-3.js |
| ansBack | 8458 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8476 | 1 | — | 0120-giac-3.js |
| bigGet | 8482 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8485 | 1 | — | 0120-giac-3.js |
| bigTried | 8486 | 1 | — | 0120-giac-3.js |
| hpGet | 8487 | 1 | — | 0120-giac-3.js |
| selUnc | 8491 | 5 | — | 0120-giac-3.js |
| lineUsable | 8497 | 1 | — | 0120-giac-3.js |
| refApprox | 8499 | 7 | — | 0120-giac-3.js |
| refineRefs | 8510 | 36 | — | 0120-giac-3.js |
| askExact | 8556 | 8 | — | 0120-giac-3.js |
| askValue | 8564 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8574 | 23 | — | 0120-giac-3.js |
| knowSure | 8599 | 26 | — | 0120-giac-3.js |
| sureRefs | 8626 | 6 | — | 0120-giac-3.js |
| lineAgain | 8637 | 1 | — | 0120-giac-3.js |
| ungrouped | 8638 | 1 | — | 0120-giac-3.js |
| bigExact | 8639 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8680 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8692 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8698 | 4 | — | 0120-giac-3.js |
| insertResult | 8703 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8742 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8751 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8753 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8759 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8760 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8768 | 1 | — | 0120-giac-3.js |
| renderHistory | 8776 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8815 | 4 | — | 0120-giac-3.js |
| drawOlder | 8819 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8834 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8838 | 12 | — | 0120-giac-3.js |
| historyItem | 8851 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8914 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8940 | 16 | — | 0120-giac-3.js |
| oneItems | 8963 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8964 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8965 | 11 | — | 0120-giac-3.js |
| oneLines | 8976 | 14 | — | 0120-giac-3.js |
| edgeFade | 8992 | 6 | — | 0120-giac-3.js |
| fadeSel | 9002 | 1 | — | 0120-giac-3.js |
| fadesIn | 9003 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9016 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9028 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9059 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9111 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9112 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9120 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9155 | 1 | — | 0120-giac-3.js |
| historyMenu | 9156 | 93 | — | 0120-giac-3.js |
| functionOfX | 9252 | 8 | — | 0120-giac-3.js |
| outerParens | 9261 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9280 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9339 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9349 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9359 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9372 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9377 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9389 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9391 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9404 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9407 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9427 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9433 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9434 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9441 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9471 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9472 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9476 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9494 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9612 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9659 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9850 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9912 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9947 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9968 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11082 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11096 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11099 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11105 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11106 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11123 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11127 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11128 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11140 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11150 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11212 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11252 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11385 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11427 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11434 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11435 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11447 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11448 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11449 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11450 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11456 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11482 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11496 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11503 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11519 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11587 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11629 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11638 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11647 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11656 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11666 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11682 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11690 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11696 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11712 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11717 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11729 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11730 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11732 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11735 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11741 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11754 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11755 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11757 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11764 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11782 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11793 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11798 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11812 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11828 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11835 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11843 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11844 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11893 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11895 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11942 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11960 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11968 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11989 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11990 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12003 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12019 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12053 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12067 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12074 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12075 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12087 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12092 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12253 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12263 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12281 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12290 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12311 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12317 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12338 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12344 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12354 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12369 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12401 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12406 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12445 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12475 | 4 | — | 0150-a-line-of-the.js |
| layers | 12479 | 17 | — | 0150-a-line-of-the.js |
| panel | 12498 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12543 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12618 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12626 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12643 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12694 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12724 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12751 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12756 | 14 | — | 0160-examples.js |
| runStarter | 12770 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12780 | 1 | — | 0160-examples.js |
| useExample | 12922 | 4 | — | 0160-examples.js |
| openExamples | 12926 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12962 | 8 | — | 0170-catalogs.js |
| readCatalog | 12970 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13024 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13032 | 7 | — | 0170-catalogs.js |
| catName | 13080 | 1 | — | 0170-catalogs.js |
| openCatalog | 13242 | 68 | — | 0170-catalogs.js |
| localName | 13315 | 8 | — | 0170-catalogs.js |
| catalogRow | 13323 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13363 | 6 | — | 0170-catalogs.js |
| argSep | 13371 | 1 | — | 0170-catalogs.js |
| syntaxText | 13372 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13383 | 4 | — | 0170-catalogs.js |
| useItem | 13387 | 5 | — | 0170-catalogs.js |
| unitText | 13430 | 5 | — | 0170-catalogs.js |
| loadSugData | 13435 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13442 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13470 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13486 | 15 | — | 0170-catalogs.js |
| unitsIn | 13503 | 14 | — | 0170-catalogs.js |
| unitNote | 13517 | 1 | — | 0170-catalogs.js |
| conversionChips | 13547 | 13 | — | 0170-catalogs.js |
| nameChips | 13562 | 40 | — | 0170-catalogs.js |
| unitCategory | 13603 | 4 | — | 0170-catalogs.js |
| showSuggest | 13607 | 11 | — | 0170-catalogs.js |
| applySuggest | 13619 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13646 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13688 | 62 | — | 0170-catalogs.js |
| argContext | 13756 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13774 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13811 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13843 | 1 | — | 0180-plot.js |
| topParts | 13845 | 12 | — | 0180-plot.js |
| topEquals | 13858 | 9 | — | 0180-plot.js |
| polarText | 13868 | 1 | — | 0180-plot.js |
| lineItems | 13870 | 28 | — | 0180-plot.js |
| equal2dKey | 13902 | 1 | — | 0180-plot.js |
| equal2dFor | 13903 | 9 | — | 0180-plot.js |
| plotItems | 13912 | 7 | — | 0180-plot.js |
| itemDefines | 13922 | 1 | — | 0180-plot.js |
| boxKind | 13937 | 1 | — | 0180-plot.js |
| tRange | 13939 | 1 | — | 0180-plot.js |
| sampleCurve | 13941 | 28 | — | 0180-plot.js |
| marchCells | 13971 | 48 | — | 0180-plot.js |
| gridAxis | 14019 | 1 | — | 0180-plot.js |
| computeImplicit | 14021 | 50 | — | 0180-plot.js |
| implicitWindow | 14072 | 8 | — | 0180-plot.js |
| shownExpr | 14083 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14095 | 1 | — | 0190-sliders.js |
| fkLetters | 14098 | 4 | — | 0190-sliders.js |
| sliderLetters | 14102 | 10 | — | 0190-sliders.js |
| withSliders | 14113 | 4 | — | 0190-sliders.js |
| sliderOf | 14120 | 9 | — | 0190-sliders.js |
| sliderSet | 14129 | 5 | — | 0190-sliders.js |
| sliderValues | 14134 | 5 | — | 0190-sliders.js |
| sliderShown | 14139 | 1 | — | 0190-sliders.js |
| sliderBox | 14142 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14270 | 22 | — | 0190-sliders.js |
| sliderGif | 14294 | 39 | — | 0190-sliders.js |
| frameWithBand | 14334 | 12 | — | 0190-sliders.js |
| closedCurve | 14348 | 6 | — | 0190-sliders.js |
| selfCrossings | 14360 | 35 | — | 0190-sliders.js |
| crossesItself | 14395 | 40 | — | 0190-sliders.js |
| polarCover | 14444 | 42 | — | 0190-sliders.js |
| overlapShare | 14486 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14526 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14557 | 1 | — | 0190-sliders.js |
| curveValue | 14558 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14579 | 23 | — | 0190-sliders.js |
| computeCurves | 14602 | 12 | — | 0190-sliders.js |
| curvesBox | 14615 | 8 | — | 0190-sliders.js |
| drawCurves | 14623 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14643 | 10 | — | 0190-sliders.js |
| openPlot | 14653 | 213 | — | 0190-sliders.js |
| openPlotWith | 14874 | 30 | — | 0190-sliders.js |
| askEngine | 14909 | 4 | — | 0190-sliders.js |
| askNumber | 14918 | 4 | — | 0190-sliders.js |
| askText | 14924 | 1 | — | 0190-sliders.js |
| withoutC | 14928 | 8 | — | 0190-sliders.js |
| applyPending | 14937 | 45 | — | 0190-sliders.js |
| compute | 14982 | 98 | — | 0190-sliders.js |
| autoView | 15080 | 50 | — | 0190-sliders.js |
| ctlRoom | 15131 | 4 | — | 0190-sliders.js |
| withoutRoom | 15136 | 5 | — | 0190-sliders.js |
| gifRoom | 15142 | 5 | — | 0190-sliders.js |
| niceStep | 15147 | 6 | — | 0190-sliders.js |
| fmt | 15154 | 7 | — | 0190-sliders.js |
| gridValues | 15163 | 8 | — | 0190-sliders.js |
| viewOk | 15172 | 4 | — | 0190-sliders.js |
| draw | 15176 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15287 | 27 | — | 0190-sliders.js |
| shortValue | 15316 | 10 | — | 0190-sliders.js |
| zoom | 15326 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15357 | 134 | — | 0190-sliders.js |
| showPoint | 15491 | 22 | — | 0190-sliders.js |
| setItems | 15514 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15546 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15594 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15595 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15600 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15616 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15620 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15621 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15636 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15665 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15675 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15700 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15761 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15767 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15773 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15784 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15795 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15805 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15831 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15849 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15873 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15885 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15894 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15907 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15927 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15950 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15958 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15960 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15974 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16000 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16002 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16008 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16023 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16031 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16033 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16053 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16076 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16082 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16089 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16111 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16142 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16148 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16158 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16190 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16210 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16212 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16222 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16240 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16248 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16255 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16272 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16284 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16297 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16299 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16304 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16310 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16311 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16313 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16314 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16321 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16331 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16339 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16391 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16396 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16404 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16419 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16451 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16520 | 65 | — | 0230-area.js |
| syncAreaBox | 16586 | 8 | — | 0230-area.js |
| setAreaOpen | 16596 | 11 | — | 0230-area.js |
| revToggled | 16609 | 11 | — | 0230-area.js |
| revFailed | 16628 | 6 | — | 0230-area.js |
| revLit | 16634 | 1 | — | 0230-area.js |
| revTo3d | 16635 | 25 | — | 0230-area.js |
| revHint | 16662 | 13 | — | 0230-area.js |
| revReady | 16677 | 7 | — | 0230-area.js |
| buildShapes | 16688 | 27 | — | 0230-area.js |
| buildShapes2d | 16715 | 1 | — | 0230-area.js |
| drawShape2d | 16718 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16730 | 23 | — | 0230-area.js |
| areaG | 16753 | 1 | — | 0230-area.js |
| areaTyped | 16757 | 1 | — | 0230-area.js |
| areaPairChanged | 16758 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16830 | 16 | — | 0230-area.js |
| findCrossings | 16850 | 44 | — | 0230-area.js |
| crossingsOver | 16897 | 12 | — | 0230-area.js |
| niceNumber | 16911 | 14 | — | 0230-area.js |
| short | 16925 | 1 | — | 0230-area.js |
| splitRoots | 16927 | 8 | — | 0230-area.js |
| computeArea | 16938 | 12 | — | 0230-area.js |
| areaNotDrawn | 16951 | 10 | — | 0230-area.js |
| areaKey | 16962 | 4 | — | 0230-area.js |
| showAreaMode | 16966 | 7 | — | 0230-area.js |
| setAreaMode | 16973 | 11 | — | 0230-area.js |
| revealArea | 16985 | 9 | — | 0230-area.js |
| computeAreaOnly | 16995 | 95 | — | 0230-area.js |
| seriesY | 17092 | 11 | — | 0230-area.js |
| drawArea | 17103 | 88 | — | 0230-area.js |
| fmtK | 17192 | 5 | — | 0230-area.js |
| revState | 17198 | 4 | — | 0230-area.js |
| revUndoable | 17202 | 12 | — | 0230-area.js |
| revRestore | 17214 | 7 | — | 0230-area.js |
| revOpen | 17222 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17241 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17242 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17244 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17249 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17261 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17264 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17277 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17292 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17341 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17348 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17355 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17366 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17389 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17410 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17424 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17434 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17438 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17493 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17495 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17641 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17668 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17759 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17905 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17937 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17950 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17966 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17967 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17969 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17981 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17994 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18001 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18005 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18016 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18222 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18239 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18405 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18423 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18426 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18450 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18470 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18477 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18502 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18515 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18581 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18694 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18729 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18742 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18772 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18794 | 1 | — | 0260-volume.js |
| shapeTo3d | 18796 | 7 | — | 0260-volume.js |
| buildVolume3d | 18803 | 146 | — | 0260-volume.js |
| volumeAuto | 18951 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18963 | 7 | — | 0260-volume.js |
| drawSphere | 18972 | 26 | — | 0260-volume.js |
| clearVolume | 18999 | 8 | — | 0260-volume.js |
| setVolumeShade | 19009 | 15 | — | 0260-volume.js |
| solidNow | 19032 | 7 | — | 0260-volume.js |
| showSolidValues | 19039 | 17 | — | 0260-volume.js |
| solidRefresh | 19057 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19062 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19069 | 30 | — | 0260-volume.js |
| volumeSetup | 19100 | 10 | — | 0260-volume.js |
| realRegion | 19120 | 10 | — | 0260-volume.js |
| findRealRegion | 19130 | 58 | — | 0260-volume.js |
| signChanges | 19189 | 9 | — | 0260-volume.js |
| polar | 19198 | 1 | — | 0260-volume.js |
| regionExpr | 19201 | 6 | — | 0260-volume.js |
| regionNumeric | 19209 | 10 | — | 0260-volume.js |
| regionDigits | 19220 | 1 | — | 0260-volume.js |
| regionExact | 19226 | 1 | — | 0260-volume.js |
| regionIntegral | 19229 | 8 | — | 0260-volume.js |
| aboutValue | 19238 | 1 | — | 0260-volume.js |
| computeVolume | 19241 | 32 | — | 0260-volume.js |
| encOffer | 19276 | 9 | — | 0260-volume.js |
| computeSurface | 19287 | 71 | — | 0260-volume.js |
| encD | 19381 | 1 | — | 0260-volume.js |
| encGrid | 19383 | 5 | — | 0260-volume.js |
| encParts | 19389 | 22 | — | 0260-volume.js |
| encEdge | 19413 | 14 | — | 0260-volume.js |
| nearSimples | 19428 | 12 | — | 0260-volume.js |
| nearSimple | 19440 | 1 | — | 0260-volume.js |
| shiftSq | 19442 | 1 | — | 0260-volume.js |
| encValues | 19444 | 1 | — | 0260-volume.js |
| encRound | 19446 | 39 | — | 0260-volume.js |
| encRect | 19487 | 33 | — | 0260-volume.js |
| encSum | 19522 | 28 | — | 0260-volume.js |
| encNumeric | 19552 | 6 | — | 0260-volume.js |
| encText | 19559 | 12 | — | 0260-volume.js |
| encExpr | 19573 | 13 | — | 0260-volume.js |
| encIntegral | 19588 | 20 | — | 0260-volume.js |
| encRegion | 19611 | 34 | — | 0260-volume.js |
| computeEnclosed | 19646 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19736 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19737 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19750 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19762 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19783 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19785 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19885 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19958 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19975 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19975 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19977 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19985 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20000 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20008 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20014 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20049 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20059 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20071 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20155 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20161 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20170 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20249 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20251 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20260 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20285 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20316 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20382 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20402 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20415 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20426 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20427 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20433 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20491 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20492 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20492 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20493 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20494 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20496 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20533 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20547 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20548 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20554 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20578 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20587 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20622 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20629 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20632 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20639 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20657 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20664 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20692 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20699 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20704 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20705 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20895 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20908 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20958 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20966 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20982 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21016 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21034 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21035 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21042 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21048 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21060 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21065 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21080 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21099 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21120 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21170 | 10 | — | 0290-3d-plot-1.js |
| labText | 21181 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21184 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21185 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21196 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21211 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21216 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21235 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21250 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21279 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21281 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21283 | 1 | — | 0290-3d-plot-1.js |
| digits | 21285 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21295 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21299 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21306 | 29 | — | 0290-3d-plot-1.js |
| digText | 21336 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21345 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21347 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21349 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21353 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21365 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21445 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21454 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21470 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21477 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21650 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21677 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21706 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21727 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21739 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21752 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21765 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21823 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21826 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21855 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21933 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21964 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22005 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22050 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22057 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22063 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22072 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22077 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22083 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22084 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22085 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22089 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22090 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22091 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22099 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22151 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22175 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22232 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22262 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22295 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22319 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22326 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22385 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22392 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22603 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22622 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22665 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22668 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22669 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22671 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22675 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22681 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22796 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22845 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22865 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23000 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23013 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23070 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23191 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23356 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23399 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23600 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23621 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23623 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23634 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23653 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23684 | 1 | — | 0310-3d-plot-3.js |
| pp | 23686 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23689 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23696 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23706 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23713 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23751 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23791 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23799 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23806 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23836 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23838 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23845 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23862 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23876 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23951 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24066 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24136 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24165 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24218 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24243 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24302 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24314 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24566 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24570 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25357 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25370 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25391 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25422 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25642 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25643 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25645 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25654 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25655 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25657 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25660 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25661 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25667 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25678 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25679 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25692 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25725 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25739 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25759 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25782 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25806 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25826 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25843 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25848 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25854 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25868 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25869 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25886 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25912 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25923 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25947 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25960 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25987 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26530 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26536 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26540 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26541 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26542 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26548 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26567 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26625 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26629 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26635 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26643 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26656 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26861 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26918 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26921 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26924 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26925 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26926 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26952 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26959 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26971 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26980 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27000 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27023 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27029 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27033 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27052 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27090 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27134 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27168 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27170 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27171 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27177 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27179 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27191 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27204 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27216 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27227 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27246 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27259 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27281 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27288 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27300 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27305 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27350 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27378 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27393 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27441 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27689 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27714 | 14 | — | 0380-user-definitions.js |
| noteNames | 27729 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27748 | 8 | — | 0380-user-definitions.js |
| noArgument | 27757 | 1 | — | 0380-user-definitions.js |
| savedForm | 27759 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27764 | 30 | — | 0380-user-definitions.js |
| renameDef | 27798 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27809 | 5 | — | 0380-user-definitions.js |
| defsNow | 27815 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27821 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27837 | 1 | — | 0380-user-definitions.js |
| openDefs | 27838 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27993 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28001 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28020 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28048 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28058 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28059 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28068 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28079 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28089 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28133 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28154 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28166 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28179 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28192 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28193 | 28 | — | 0400-history-search-selection.js |
| selKey | 28226 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28227 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28251 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28276 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28284 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28313 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28321 | 12 | — | 0400-history-search-selection.js |
| selMore | 28333 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28406 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28411 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28423 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28424 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28440 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28449 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28479 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28493 | 7 | — | 0410-memory-keys.js |
| showMemory | 28500 | 10 | — | 0410-memory-keys.js |
| memOp | 28516 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28535 | 1 | — | 0410-memory-keys.js |
| memRecall | 28544 | 3 | — | 0410-memory-keys.js |
| memAdd | 28549 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28619 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28633 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28650 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28655 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28672 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28682 | 5 | — | 0420-what-is-new.js |
| CARDS | 28689 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28697 | 5 | — | 0420-what-is-new.js |
| closeNews | 28704 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28705 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28749 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28772 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28773 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28776 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28787 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28789 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28818 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28828 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28833 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28842 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28892 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28894 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28910 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28920 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28930 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28938 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28940 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28961 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28983 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29001 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29010 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29027 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29030 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29036 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29045 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29055 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29066 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29091 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29095 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29102 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29123 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29124 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29138 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29144 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29150 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29165 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29269 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29276 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29304 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29310 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29319 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29326 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29333 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29335 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29341 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29346 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29351 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29352 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29353 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29362 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29367 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29378 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29385 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29409 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29412 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29429 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29460 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29467 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29470 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29473 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29477 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29488 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29507 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29729 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29746 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29748 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29756 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29760 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29767 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29776 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29783 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29790 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29813 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29814 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29818 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29830 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29844 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29906 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29939 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30026 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30039 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30076 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30078 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30080 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30083 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30090 | 1 | — | 0440-everyday-calculations.js |
| grown | 30093 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30095 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30174 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30176 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30215 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30222 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30224 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30225 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30227 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30227 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30229 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30231 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30234 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30238 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30238 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30240 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30242 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30244 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30246 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30259 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30263 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30264 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30268 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30327 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30337 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30347 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30445 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30519 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30568 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30645 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30689 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30699 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30759 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30766 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30768 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30788 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30789 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30790 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30792 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30795 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30796 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30842 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30857 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30861 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30867 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30873 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30920 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30936 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30938 | 5 | — | 0460-statistics-1.js |
| statNum | 30944 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30959 | 5 | — | 0460-statistics-1.js |
| statVal | 30968 | 4 | — | 0460-statistics-1.js |
| statPlain | 30980 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30991 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31003 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31015 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31028 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31035 | 4 | — | 0460-statistics-1.js |
| statMedian | 31045 | 1 | — | 0460-statistics-1.js |
| statSum | 31049 | 5 | — | 0460-statistics-1.js |
| statOne | 31055 | 17 | — | 0460-statistics-1.js |
| allSame | 31075 | 1 | — | 0460-statistics-1.js |
| statLine | 31078 | 17 | — | 0460-statistics-1.js |
| statR2 | 31097 | 10 | — | 0460-statistics-1.js |
| statModels | 31108 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31228 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31242 | 1 | — | 0460-statistics-1.js |
| notePut | 31243 | 1 | — | 0460-statistics-1.js |
| noteSum | 31244 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31245 | 21 | — | 0460-statistics-1.js |
| slipKey | 31294 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31296 | 155 | — | 0460-statistics-1.js |
| importDecode | 31466 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31484 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31505 | 7 | — | 0460-statistics-1.js |
| importParse | 31513 | 33 | — | 0460-statistics-1.js |
| importFailText | 31546 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31559 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31574 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31650 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31674 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31680 | 2 | — | 0460-statistics-1.js |
| noteWord | 31684 | 1 | — | 0460-statistics-1.js |
| noteUses | 31686 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31700 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32389 | 9 | — | 0470-statistics-2.js |
| DISTS | 32399 | 7 | — | 0470-statistics-2.js |
| distCheck | 32408 | 7 | — | 0470-statistics-2.js |
| distPdf | 32416 | 14 | — | 0470-statistics-2.js |
| distMoments | 32451 | 7 | — | 0470-statistics-2.js |
| distRange | 32458 | 8 | — | 0470-statistics-2.js |
| distExpr | 32472 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32489 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32532 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32560 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32576 | 8 | — | 0470-statistics-2.js |
| tickNum | 32584 | 1 | — | 0470-statistics-2.js |
| binStep | 32588 | 10 | — | 0470-statistics-2.js |
| statPoly | 32599 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32620 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32622 | 1 | — | 0470-statistics-2.js |
| statsNow | 32628 | 1 | — | 0470-statistics-2.js |
| statsWith | 32635 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32647 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32670 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32684 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33435 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33441 | 5 | — | 0470-statistics-2.js |
| unitKind | 33456 | 1 | — | 0470-statistics-2.js |
| convUnits | 33459 | 1 | — | 0470-statistics-2.js |
| unitShort | 33461 | 1 | — | 0470-statistics-2.js |
| unitName | 33463 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33465 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33466 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33468 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33470 | 4 | — | 0470-statistics-2.js |
| plainText | 33480 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33482 | 6 | — | 0470-statistics-2.js |
| currencySign | 33489 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33496 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33498 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33501 | 1 | — | 0470-statistics-2.js |
| unitParts | 33503 | 12 | — | 0470-statistics-2.js |
| unitWords | 33516 | 1 | — | 0470-statistics-2.js |
| unitFind | 33518 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33540 | 33 | — | 0470-statistics-2.js |
| openConverter | 33575 | 5 | — | 0470-statistics-2.js |
| convertPane | 33587 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33594 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34055 | 1 | — | 0480-tools-1.js |
| toolMatches | 34056 | 6 | — | 0480-tools-1.js |
| toolTexts | 34067 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34080 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34089 | 4 | — | 0480-tools-1.js |
| toolMoment | 34098 | 1 | — | 0480-tools-1.js |
| toolCopy | 34099 | 1 | — | 0480-tools-1.js |
| toolKeep | 34100 | 1 | — | 0480-tools-1.js |
| toolMemo | 34102 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34103 | 1 | — | 0480-tools-1.js |
| itApi | 34104 | 8 | — | 0480-tools-1.js |
| loadCAD | 34113 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34119 | 4 | — | 0480-tools-1.js |
| cadApi | 34123 | 12 | — | 0480-tools-1.js |
| openCAD | 34135 | 4 | — | 0480-tools-1.js |
| pickCad | 34141 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34166 | 8 | — | 0480-tools-1.js |
| cadArrived | 34174 | 26 | — | 0480-tools-1.js |
| loadAR | 34201 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34204 | 4 | — | 0480-tools-1.js |
| arApi | 34210 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34217 | 3 | — | 0480-tools-1.js |
| loadTech | 34223 | 4 | — | 0480-tools-1.js |
| jsonOf | 34227 | 1 | — | 0480-tools-1.js |
| techApi | 34228 | 23 | — | 0480-tools-1.js |
| openTech | 34251 | 3 | — | 0480-tools-1.js |
| openToolLine | 34255 | 1 | — | 0480-tools-1.js |
| itKindOf | 34260 | 17 | — | 0480-tools-1.js |
| itWork | 34277 | 4 | — | 0480-tools-1.js |
| itPreview | 34282 | 8 | — | 0480-tools-1.js |
| itCommit | 34291 | 13 | — | 0480-tools-1.js |
| updateItBand | 34307 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34323 | 3 | — | 0480-tools-1.js |
| useTool | 34326 | 11 | — | 0480-tools-1.js |
| toolRow | 34337 | 5 | — | 0480-tools-1.js |
| openTools | 34342 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34408 | 2 | — | 0480-tools-1.js |
| PV | 34411 | 23 | — | 0480-tools-1.js |
| PHYS | 34436 | 146 | — | 0480-tools-1.js |
| sigDigits | 34583 | 8 | — | 0480-tools-1.js |
| sigRound | 34595 | 16 | — | 0480-tools-1.js |
| unitShow | 34612 | 1 | — | 0480-tools-1.js |
| supNum | 34613 | 1 | — | 0480-tools-1.js |
| unitDim | 34616 | 8 | — | 0480-tools-1.js |
| closedExpr | 34627 | 1 | — | 0480-tools-1.js |
| physValue | 34628 | 16 | — | 0480-tools-1.js |
| physParse | 34645 | 6 | — | 0480-tools-1.js |
| physAsk | 34664 | 1 | — | 0480-tools-1.js |
| physGate | 34666 | 21 | — | 0480-tools-1.js |
| physSolve | 34687 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34739 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34936 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34937 | 1 | — | 0480-tools-1.js |
| prRng | 34940 | 5 | — | 0480-tools-1.js |
| prGcd | 34945 | 1 | — | 0480-tools-1.js |
| prQ | 34946 | 1 | — | 0480-tools-1.js |
| prQtext | 34947 | 1 | — | 0480-tools-1.js |
| prPoly | 34950 | 9 | — | 0480-tools-1.js |
| prMake | 34960 | 75 | — | 0480-tools-1.js |
| prSteps | 35036 | 1 | — | 0480-tools-1.js |
| prAsk | 35037 | 6 | — | 0480-tools-1.js |
| prAnswer | 35044 | 8 | — | 0480-tools-1.js |
| prParts | 35053 | 7 | — | 0480-tools-1.js |
| prJudge | 35061 | 23 | — | 0480-tools-1.js |
| prHint | 35085 | 11 | — | 0480-tools-1.js |
| prRedo | 35096 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35097 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35098 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35102 | 2 | — | 0480-tools-1.js |
| prIsIT | 35104 | 1 | — | 0480-tools-1.js |
| prSub | 35105 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35106 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35107 | 76 | — | 0480-tools-1.js |
| prAskIT | 35183 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35209 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35221 | 18 | — | 0480-tools-1.js |
| prHintIT | 35240 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35268 | 32 | — | 0480-tools-1.js |
| itGoName | 35416 | 6 | — | 0490-tools-2.js |
| itGo | 35422 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35427 | 23 | — | 0490-tools-2.js |
| openITIndex | 35450 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35464 | 13 | — | 0490-tools-2.js |
| prPrint | 35477 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35487 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35597 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35681 | 1 | — | 0490-tools-2.js |
| cardOf | 35690 | 1 | — | 0490-tools-2.js |
| levelName | 35691 | 1 | — | 0490-tools-2.js |
| openLearn | 35692 | 30 | — | 0490-tools-2.js |
| cardGraph | 35723 | 37 | — | 0490-tools-2.js |
| cardExample | 35764 | 18 | — | 0490-tools-2.js |
| cardSection | 35782 | 1 | — | 0490-tools-2.js |
| symLearned | 35799 | 1 | — | 0490-tools-2.js |
| symDictInto | 35800 | 25 | — | 0490-tools-2.js |
| symExample | 35829 | 7 | — | 0490-tools-2.js |
| symSlider | 35837 | 28 | — | 0490-tools-2.js |
| openSymCard | 35866 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35893 | 33 | — | 0490-tools-2.js |
| openCard | 35927 | 34 | — | 0490-tools-2.js |
| autoArgs | 35962 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35963 | 27 | — | 0490-tools-2.js |
| keyWhere | 35994 | 8 | — | 0490-tools-2.js |
| howShown | 36002 | 1 | — | 0490-tools-2.js |
| howGo | 36003 | 1 | — | 0490-tools-2.js |
| howRow | 36004 | 9 | — | 0490-tools-2.js |
| cardForLine | 36014 | 24 | — | 0490-tools-2.js |
| cardKeys | 36039 | 1 | — | 0490-tools-2.js |
| cardHow | 36044 | 7 | — | 0490-tools-2.js |
| lsE | 36052 | 1 | — | 0490-tools-2.js |
| lsS | 36053 | 1 | — | 0490-tools-2.js |
| ownText | 36055 | 1 | — | 0490-tools-2.js |
| lessonFill | 36066 | 10 | — | 0490-tools-2.js |
| prHow | 36078 | 1 | — | 0490-tools-2.js |
| unitSheet | 36081 | 10 | — | 0490-tools-2.js |
| newestLine | 36094 | 1 | — | 0490-tools-2.js |
| openToolId | 36095 | 1 | — | 0490-tools-2.js |
| open3dTry | 36096 | 7 | — | 0490-tools-2.js |
| needLine | 36103 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36104 | 36 | — | 0490-tools-2.js |
| openAppCard | 36140 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36159 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36164 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36172 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36184 | 8 | — | 0500-lists.js |
| openLists | 36192 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36216 | 2 | — | 0510-result-actions.js |
| copyActs | 36218 | 1 | — | 0510-result-actions.js |
| valueSheet | 36219 | 6 | — | 0510-result-actions.js |
| resultSheet | 36233 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36246 | 7 | — | 0510-result-actions.js |
| keepResult | 36261 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36271 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36447 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36655 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36697 | 1 | — | 0520-settings.js |
| updateChips | 36698 | 12 | — | 0520-settings.js |
| fitBar | 36718 | 6 | — | 0520-settings.js |
| fitEntry | 36743 | 27 | — | 0520-settings.js |
| fieldInSight | 36772 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36782 | 10 | — | 0520-settings.js |
| precisionOther | 36793 | 6 | — | 0520-settings.js |
| cycle | 36799 | 7 | — | 0520-settings.js |
| quickNow | 36810 | 1 | — | 0520-settings.js |
| quickSheet | 36811 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36833 | 6 | — | 0520-settings.js |
| saveSettings | 36844 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36862 | 5 | — | 0530-about.js |
| shareApp | 36868 | 6 | — | 0530-about.js |
| sendFeedback | 36876 | 9 | — | 0530-about.js |
| openAbout | 36885 | 51 | — | 0530-about.js |
| loadLicenses | 36937 | 10 | — | 0530-about.js |
| openLicenses | 36947 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36976 | 1 | — | 0540-pro.js |
| proPrompt | 36982 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37019 | 5 | — | 0540-pro.js |
| openTerms | 37027 | 1 | — | 0540-pro.js |
| cautionLine | 37033 | 4 | — | 0540-pro.js |
| joinSentences | 37038 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37043 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37055 | 1 | — | 0540-pro.js |
| PRO_LINE | 37057 | 24 | — | 0540-pro.js |
| PRO_INFO | 37082 | 32 | — | 0540-pro.js |
| proFeatures | 37118 | 7 | — | 0540-pro.js |
| proIco | 37148 | 6 | — | 0540-pro.js |
| freeFeatures | 37155 | 6 | — | 0540-pro.js |
| openPro | 37161 | 7 | — | 0540-pro.js |
| proStrip | 37172 | 18 | — | 0540-pro.js |
| fillPro | 37190 | 78 | — | 0540-pro.js |
| buyPro | 37268 | 4 | — | 0540-pro.js |
| restorePro | 37272 | 5 | — | 0540-pro.js |
| proChanged | 37278 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37294 | 30 | — | 0550-export.js |
| plainNumber | 37329 | 4 | — | 0550-export.js |
| clearHistImport | 37341 | 4 | histImport | 0550-export.js |
| importHistory | 37345 | 6 | histImport | 0550-export.js |
| csvContext | 37366 | 6 | — | 0550-export.js |
| readContext | 37372 | 13 | — | 0550-export.js |
| mapSnapshot | 37385 | 1 | — | 0550-export.js |
| fitFormOk | 37390 | 1 | — | 0550-export.js |
| histArith | 37391 | 1 | — | 0550-export.js |
| histValueOk | 37392 | 1 | — | 0550-export.js |
| saysExact | 37395 | 1 | — | 0550-export.js |
| keptValueOk | 37396 | 1 | — | 0550-export.js |
| histDec | 37404 | 1 | — | 0550-export.js |
| histKindCell | 37412 | 1 | — | 0550-export.js |
| histValueCell | 37420 | 1 | — | 0550-export.js |
| histSolFits | 37423 | 9 | — | 0550-export.js |
| histValueFits | 37435 | 21 | — | 0550-export.js |
| histToolFromFile | 37460 | 15 | — | 0550-export.js |
| exprForm | 37479 | 1 | — | 0550-export.js |
| histKeyExpr | 37480 | 1 | — | 0550-export.js |
| histFromComma | 37482 | 7 | — | 0550-export.js |
| histFromFile | 37493 | 6 | — | 0550-export.js |
| histExprFromFile | 37502 | 4 | — | 0550-export.js |
| histMinute | 37508 | 1 | — | 0550-export.js |
| histFileSame | 37521 | 23 | — | 0550-export.js |
| histAnswerKey | 37547 | 6 | — | 0550-export.js |
| histSameLine | 37556 | 2 | — | 0550-export.js |
| renumberRead | 37562 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37577 | 6 | — | 0550-export.js |
| parseHistoryFile | 37584 | 94 | — | 0550-export.js |
| histCsvKey | 37703 | 1 | — | 0550-export.js |
| readHistoryFile | 37712 | 85 | histPinned | 0550-export.js |
| historyFileText | 37801 | 1 | — | 0550-export.js |
| exportHistory | 37804 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37828 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37833 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37841 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37851 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37857 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37866 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37884 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37914 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37937 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37949 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37960 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37998 | 7 | — | 0570-back-pause.js |
| resetKeys | 38009 | 5 | — | 0570-back-pause.js |
| resetSheet | 38014 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38039 | 12 | — | 0570-back-pause.js |
| undoReady | 38053 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38057 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38059 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38062 | 7 | — | 0570-back-pause.js |
| resetAll | 38069 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38099 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38108 | 23 | — | 0570-back-pause.js |
| defsOf | 38131 | 1 | — | 0570-back-pause.js |
| namesGone | 38133 | 10 | — | 0570-back-pause.js |
| putBackLater | 38146 | 7 | — | 0570-back-pause.js |
| lostSheet | 38155 | 10 | — | 0570-back-pause.js |
| resetUndo | 38165 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38226 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38235 | 4 | — | 0570-back-pause.js |
| plainObj | 38239 | 1 | — | 0570-back-pause.js |
| keptInner | 38241 | 1 | — | 0570-back-pause.js |
| nameOk | 38243 | 1 | — | 0570-back-pause.js |
| textOk | 38244 | 1 | — | 0570-back-pause.js |
| defVarOk | 38245 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38246 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38249 | 2 | — | 0570-back-pause.js |
| backupValue | 38252 | 57 | — | 0570-back-pause.js |
| backupCheck | 38312 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38361 | 4 | — | 0570-back-pause.js |
| utf8Size | 38386 | 10 | — | 0570-back-pause.js |
| megabytes | 38396 | 1 | — | 0570-back-pause.js |
| groupedInt | 38397 | 1 | — | 0570-back-pause.js |
| backupOver | 38399 | 35 | — | 0570-back-pause.js |
| backupData | 38435 | 24 | — | 0570-back-pause.js |
| backupExport | 38459 | 31 | — | 0570-back-pause.js |
| backupSaved | 38491 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38505 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38523 | 13 | — | 0570-back-pause.js |
| backupArrived | 38537 | 7 | — | 0570-back-pause.js |
| backupSheet | 38545 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38575 | 1 | — | 0570-back-pause.js |
| defineEach | 38577 | 13 | — | 0570-back-pause.js |
| backupApply | 38590 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38641 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38642 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38675 | 3 | — | 0580-boot.js |
| activeSkin | 38678 | 1 | — | 0580-boot.js |
| skinFace | 38680 | 6 | — | 0580-boot.js |
| openSettingAt | 38687 | 8 | — | 0580-boot.js |
| openThemes | 38696 | 5 | — | 0580-boot.js |
| closeSkinTip | 38706 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38707 | 21 | skinTip | 0580-boot.js |
| tellBars | 38731 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38741 | 7 | — | 0580-boot.js |
| addKeyHint | 38749 | 4 | — | 0580-boot.js |
| syncKeyHints | 38753 | 6 | — | 0580-boot.js |
| fitKeyHints | 38761 | 13 | — | 0580-boot.js |
| applyTheme | 38775 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38806 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38831 | 19 | — | 0580-boot.js |
| chooseLanguage | 38853 | 5 | — | 0580-boot.js |
| langAutoLabel | 38859 | 5 | — | 0580-boot.js |
| langAutoNote | 38864 | 1 | — | 0580-boot.js |
| setLanguage | 38865 | 25 | — | 0580-boot.js |
| boot | 38914 | 29 | — | 0580-boot.js |
| startupMark | 38948 | 8 | — | 0580-boot.js |
| startEngine | 38956 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
