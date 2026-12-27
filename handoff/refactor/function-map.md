# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,035、ページの関数の一番上の関数 1,785、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24586 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32700 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31716 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26003 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5711 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33610 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24330 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27457 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29523 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14669 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36463 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18032 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26672 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23415 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9669 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20721 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34755 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22408 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21493 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18255 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23207 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12103 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31312 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27854 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18819 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34452 | 146 | tools | 0480-tools-1.js |
| revShells | 17511 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17775 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5021 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15373 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12272 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11411 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28035 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8785 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28148 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31588 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13414 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38656 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5640 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5640 | 3 | 2 | commit, commitWork |
| skinTip | 38721 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5640 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12761 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13414 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37354 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37964 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28945 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36868 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5640 | 2 | 1 | commitWork |
| flashTimer | 6004 | 2 | 1 | flashRecorded |
| iRad | 15779 | 2 | 1 | computeCurveSolid |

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
| stopPreview | 3923 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3924 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3963 | 17 | — | 0090-elements-2.js |
| resultOf | 3982 | 1 | — | 0090-elements-2.js |
| shownText | 3983 | 6 | — | 0090-elements-2.js |
| displayResult | 3989 | 7 | — | 0090-elements-2.js |
| copyResultText | 3998 | 5 | — | 0090-elements-2.js |
| latexOf | 4006 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4040 | 20 | — | 0090-elements-2.js |
| ungroupText | 4062 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4068 | 4 | — | 0090-elements-2.js |
| resultText | 4072 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4083 | 40 | — | 0090-elements-2.js |
| supText | 4136 | 1 | — | 0090-elements-2.js |
| topApprox | 4138 | 13 | — | 0090-elements-2.js |
| answerWords | 4154 | 6 | — | 0090-elements-2.js |
| resultLines | 4161 | 7 | — | 0090-elements-2.js |
| hasUnits | 4169 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4175 | 7 | — | 0090-elements-2.js |
| numberNodes | 4185 | 41 | — | 0090-elements-2.js |
| plainInto | 4227 | 14 | — | 0090-elements-2.js |
| groupText | 4247 | 14 | — | 0090-elements-2.js |
| mathWords | 4265 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4329 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4360 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4397 | 7 | — | 0090-elements-2.js |
| showResult | 4404 | 20 | — | 0090-elements-2.js |
| showReply | 4424 | 1 | — | 0090-elements-2.js |
| fitLines | 4427 | 34 | — | 0090-elements-2.js |
| isMathWord | 4464 | 1 | — | 0090-elements-2.js |
| mathResult | 4467 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4678 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4679 | 6 | — | 0090-elements-2.js |
| argName | 4765 | 8 | — | 0090-elements-2.js |
| argNames | 4773 | 1 | — | 0090-elements-2.js |
| kindText | 4774 | 7 | — | 0090-elements-2.js |
| localMessage | 4783 | 16 | — | 0090-elements-2.js |
| sayable | 4807 | 1 | — | 0090-elements-2.js |
| POLE | 4808 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4809 | 1 | — | 0090-elements-2.js |
| typedCall | 4811 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4815 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4826 | 1 | — | 0100-giac-1.js |
| casKind | 4830 | 4 | — | 0100-giac-1.js |
| lateReply | 4834 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4836 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4849 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4850 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4860 | 7 | — | 0100-giac-1.js |
| casHint | 4868 | 13 | — | 0100-giac-1.js |
| casLoad | 4884 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4888 | 9 | — | 0100-giac-1.js |
| casFailText | 4899 | 1 | — | 0100-giac-1.js |
| casPlain | 4906 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4907 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4912 | 6 | — | 0100-giac-1.js |
| casChecks | 4921 | 1 | — | 0100-giac-1.js |
| casSame | 4922 | 1 | — | 0100-giac-1.js |
| casClose | 4922 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4923 | 1 | — | 0100-giac-1.js |
| casCheck | 4923 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4930 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4960 | 21 | — | 0100-giac-1.js |
| casAngled | 4986 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4992 | 16 | — | 0100-giac-1.js |
| casSigned | 5011 | 9 | — | 0100-giac-1.js |
| casTry | 5021 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5169 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5192 | 64 | — | 0100-giac-1.js |
| whyNone | 5257 | 6 | — | 0100-giac-1.js |
| topArgs | 5264 | 10 | — | 0100-giac-1.js |
| orderNote | 5276 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5279 | 1 | — | 0100-giac-1.js |
| engineForm | 5280 | 1 | — | 0100-giac-1.js |
| exactAgain | 5291 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5302 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5340 | 15 | — | 0100-giac-1.js |
| quantityName | 5355 | 1 | — | 0100-giac-1.js |
| dimText | 5357 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5369 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5379 | 11 | — | 0100-giac-1.js |
| targetOf | 5391 | 19 | — | 0100-giac-1.js |
| dimSum | 5411 | 1 | — | 0100-giac-1.js |
| powersOf | 5412 | 1 | — | 0100-giac-1.js |
| sourceOf | 5414 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5433 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5434 | 1 | — | 0100-giac-1.js |
| otherKind | 5435 | 1 | — | 0100-giac-1.js |
| nearKind | 5438 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5490 | 25 | — | 0100-giac-1.js |
| showPreview | 5523 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5535 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5536 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5537 | 39 | — | 0100-giac-1.js |
| inchHint | 5579 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5593 | 1 | — | 0100-giac-1.js |
| symbolNote | 5596 | 21 | — | 0100-giac-1.js |
| inNote | 5618 | 4 | — | 0100-giac-1.js |
| inchNote | 5622 | 10 | — | 0100-giac-1.js |
| cutMessage | 5633 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5655 | 1 | — | 0100-giac-1.js |
| fieldStep | 5656 | 1 | — | 0100-giac-1.js |
| later | 5657 | 1 | — | 0100-giac-1.js |
| waits | 5658 | 1 | — | 0100-giac-1.js |
| commit | 5679 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5698 | 7 | — | 0100-giac-1.js |
| exactCame | 5708 | 3 | — | 0100-giac-1.js |
| commitWork | 5711 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5996 | 1 | — | 0100-giac-1.js |
| keptStale | 5997 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6001 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6005 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6015 | 12 | — | 0100-giac-1.js |
| keepLine | 6027 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6068 | 20 | — | 0100-giac-1.js |
| releaseKept | 6090 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6122 | 1 | — | 0100-giac-1.js |
| keptCut | 6129 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6180 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6205 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6237 | 16 | — | 0100-giac-1.js |
| definitionMade | 6253 | 27 | — | 0100-giac-1.js |
| setInput | 6280 | 12 | — | 0100-giac-1.js |
| hasAns | 6298 | 1 | — | 0110-giac-2.js |
| ansResolved | 6299 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6320 | 7 | — | 0110-giac-2.js |
| announce | 6352 | 7 | — | 0110-giac-2.js |
| formBoxes | 6385 | 1 | — | 0110-giac-2.js |
| cfRow | 6387 | 1 | — | 0110-giac-2.js |
| cfCol | 6388 | 1 | — | 0110-giac-2.js |
| cfOp | 6389 | 1 | — | 0110-giac-2.js |
| cfBig | 6390 | 1 | — | 0110-giac-2.js |
| cfT | 6391 | 1 | — | 0110-giac-2.js |
| cfLbl | 6392 | 1 | — | 0110-giac-2.js |
| textWidth | 6492 | 1 | — | 0110-giac-2.js |
| cfTeX | 6494 | 1 | — | 0110-giac-2.js |
| renderTeX | 6495 | 4 | — | 0110-giac-2.js |
| scanBox | 6503 | 11 | — | 0110-giac-2.js |
| boxText | 6515 | 5 | — | 0110-giac-2.js |
| asUnknown | 6523 | 5 | — | 0110-giac-2.js |
| formUnknown | 6531 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6533 | 9 | — | 0110-giac-2.js |
| formVar | 6543 | 5 | — | 0110-giac-2.js |
| formValue | 6548 | 10 | — | 0110-giac-2.js |
| eqNames | 6559 | 4 | — | 0110-giac-2.js |
| countEq | 6563 | 1 | — | 0110-giac-2.js |
| formProblems | 6565 | 36 | — | 0110-giac-2.js |
| formMissing | 6602 | 9 | — | 0110-giac-2.js |
| openForm | 6612 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6735 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6797 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6821 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6871 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6875 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6910 | 7 | — | 0110-giac-2.js |
| showCellPos | 6917 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6922 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6951 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6961 | 1 | — | 0110-giac-2.js |
| buildEquations | 6962 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6996 | 2 | — | 0110-giac-2.js |
| removeEquation | 6998 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7009 | 6 | — | 0110-giac-2.js |
| eqSide | 7016 | 5 | — | 0110-giac-2.js |
| solveExpr | 7021 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7035 | 4 | — | 0110-giac-2.js |
| closeForm | 7039 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7051 | 4 | — | 0110-giac-2.js |
| focusBox | 7058 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7067 | 11 | — | 0110-giac-2.js |
| formEnter | 7081 | 17 | — | 0110-giac-2.js |
| formChanged | 7098 | 68 | — | 0110-giac-2.js |
| revealResult | 7170 | 14 | — | 0110-giac-2.js |
| formInsert | 7185 | 17 | — | 0110-giac-2.js |
| formCalculate | 7202 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7235 | 8 | — | 0110-giac-2.js |
| formRestore | 7243 | 8 | — | 0110-giac-2.js |
| formRemember | 7252 | 19 | — | 0110-giac-2.js |
| keepDraft | 7274 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7279 | 5 | — | 0110-giac-2.js |
| formStep | 7285 | 14 | — | 0110-giac-2.js |
| formClear | 7299 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7310 | 23 | — | 0110-giac-2.js |
| matrixCells | 7334 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7344 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7357 | 8 | — | 0110-giac-2.js |
| tableIn | 7374 | 18 | — | 0110-giac-2.js |
| splitRow | 7392 | 1 | — | 0110-giac-2.js |
| pasteValue | 7408 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7416 | 10 | — | 0110-giac-2.js |
| pastedValues | 7427 | 7 | — | 0110-giac-2.js |
| pastedCells | 7435 | 8 | — | 0110-giac-2.js |
| pasteText | 7445 | 6 | — | 0110-giac-2.js |
| clipApi | 7454 | 1 | — | 0110-giac-2.js |
| clipShow | 7457 | 4 | — | 0110-giac-2.js |
| clipLook | 7461 | 8 | — | 0110-giac-2.js |
| clipPaste | 7469 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7482 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7551 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7560 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7589 | 27 | — | 0110-giac-2.js |
| parseBlock | 7617 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7631 | 21 | — | 0110-giac-2.js |
| formPaste | 7652 | 28 | — | 0110-giac-2.js |
| splitTop | 7682 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7693 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7736 | 9 | — | 0110-giac-2.js |
| hasX | 7751 | 1 | — | 0110-giac-2.js |
| r6 | 7752 | 1 | — | 0110-giac-2.js |
| eqVars | 7753 | 4 | — | 0110-giac-2.js |
| formGraphable | 7757 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7777 | 12 | — | 0110-giac-2.js |
| around | 7789 | 1 | — | 0110-giac-2.js |
| pairText | 7790 | 1 | — | 0110-giac-2.js |
| formGraph | 7791 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7875 | 11 | — | 0120-giac-3.js |
| plotSystem | 7887 | 15 | — | 0120-giac-3.js |
| matrixRows | 7913 | 15 | — | 0120-giac-3.js |
| graphRoute | 7928 | 39 | — | 0120-giac-3.js |
| graphOf | 7967 | 23 | — | 0120-giac-3.js |
| graphLabel | 7991 | 2 | — | 0120-giac-3.js |
| plottable | 7998 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8007 | 1 | — | 0120-giac-3.js |
| beforeClose | 8009 | 4 | — | 0120-giac-3.js |
| selectBox | 8015 | 17 | — | 0120-giac-3.js |
| firstPart | 8034 | 1 | — | 0120-giac-3.js |
| referenceParts | 8048 | 1 | — | 0120-giac-3.js |
| referenceText | 8049 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8050 | 1 | — | 0120-giac-3.js |
| lineRefs | 8052 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8053 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8080 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8102 | 1 | — | 0120-giac-3.js |
| asValue | 8105 | 1 | — | 0120-giac-3.js |
| refsPut | 8107 | 23 | — | 0120-giac-3.js |
| putAns | 8136 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8147 | 1 | — | 0120-giac-3.js |
| isOwnName | 8158 | 1 | — | 0120-giac-3.js |
| ansApart | 8159 | 1 | — | 0120-giac-3.js |
| ansFixed | 8160 | 12 | — | 0120-giac-3.js |
| ansNot | 8172 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8186 | 1 | — | 0120-giac-3.js |
| hasConstant | 8219 | 4 | — | 0120-giac-3.js |
| rowValue | 8224 | 9 | — | 0120-giac-3.js |
| insertText | 8237 | 1 | — | 0120-giac-3.js |
| wrapValue | 8238 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8241 | 7 | — | 0120-giac-3.js |
| roundHowText | 8249 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8255 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8261 | 1 | — | 0120-giac-3.js |
| sureZeros | 8266 | 5 | — | 0120-giac-3.js |
| farFrom | 8272 | 8 | — | 0120-giac-3.js |
| halfUlp | 8281 | 1 | — | 0120-giac-3.js |
| keptValue | 8289 | 10 | — | 0120-giac-3.js |
| applyUnc | 8301 | 1 | — | 0120-giac-3.js |
| settlePM | 8306 | 1 | — | 0120-giac-3.js |
| settleUnc | 8311 | 23 | — | 0120-giac-3.js |
| pmRight | 8351 | 1 | — | 0120-giac-3.js |
| lossKind | 8352 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8367 | 1 | — | 0120-giac-3.js |
| lossFound | 8371 | 18 | — | 0120-giac-3.js |
| settleLoss | 8391 | 35 | — | 0120-giac-3.js |
| lossPreview | 8428 | 6 | — | 0120-giac-3.js |
| decParts | 8436 | 1 | — | 0120-giac-3.js |
| sigDigits | 8438 | 1 | — | 0120-giac-3.js |
| roundSig | 8440 | 1 | — | 0120-giac-3.js |
| decAgree | 8442 | 1 | — | 0120-giac-3.js |
| curPrecision | 8444 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8448 | 1 | — | 0120-giac-3.js |
| ansBack | 8464 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8482 | 1 | — | 0120-giac-3.js |
| bigGet | 8488 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8491 | 1 | — | 0120-giac-3.js |
| bigTried | 8492 | 1 | — | 0120-giac-3.js |
| hpGet | 8493 | 1 | — | 0120-giac-3.js |
| selUnc | 8497 | 5 | — | 0120-giac-3.js |
| lineUsable | 8503 | 1 | — | 0120-giac-3.js |
| refApprox | 8505 | 7 | — | 0120-giac-3.js |
| refineRefs | 8516 | 36 | — | 0120-giac-3.js |
| askExact | 8562 | 8 | — | 0120-giac-3.js |
| askValue | 8570 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8584 | 23 | — | 0120-giac-3.js |
| knowSure | 8609 | 26 | — | 0120-giac-3.js |
| sureRefs | 8636 | 6 | — | 0120-giac-3.js |
| lineAgain | 8647 | 1 | — | 0120-giac-3.js |
| ungrouped | 8648 | 1 | — | 0120-giac-3.js |
| bigExact | 8649 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8690 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8702 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8708 | 4 | — | 0120-giac-3.js |
| insertResult | 8713 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8752 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8761 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8763 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8769 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8770 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8778 | 1 | — | 0120-giac-3.js |
| renderHistory | 8786 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8825 | 4 | — | 0120-giac-3.js |
| drawOlder | 8829 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8844 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8848 | 12 | — | 0120-giac-3.js |
| historyItem | 8861 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8924 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8950 | 16 | — | 0120-giac-3.js |
| oneItems | 8973 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8974 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8975 | 11 | — | 0120-giac-3.js |
| oneLines | 8986 | 14 | — | 0120-giac-3.js |
| edgeFade | 9002 | 6 | — | 0120-giac-3.js |
| fadeSel | 9012 | 1 | — | 0120-giac-3.js |
| fadesIn | 9013 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9026 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9038 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9069 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9121 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9122 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9130 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9165 | 1 | — | 0120-giac-3.js |
| historyMenu | 9166 | 93 | — | 0120-giac-3.js |
| functionOfX | 9262 | 8 | — | 0120-giac-3.js |
| outerParens | 9271 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9290 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9349 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9359 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9369 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9382 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9387 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9399 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9401 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9414 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9417 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9437 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9443 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9444 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9451 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9481 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9482 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9486 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9504 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9622 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9669 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9860 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9922 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9957 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9978 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11092 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11106 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11109 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11115 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11116 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11133 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11137 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11138 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11150 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11160 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11222 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11262 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11395 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11437 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11444 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11445 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11457 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11458 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11459 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11460 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11466 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11492 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11506 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11513 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11529 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11598 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11640 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11649 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11658 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11667 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11677 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11693 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11701 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11707 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11723 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11728 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11740 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11741 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11743 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11746 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11752 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11765 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11766 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11768 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11775 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11793 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11804 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11809 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11823 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11839 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11846 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11854 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11855 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11904 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11906 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11953 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11971 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11979 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 12000 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12001 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12014 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12030 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12064 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12078 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12085 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12086 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12098 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12103 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12264 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12274 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12292 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12301 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12322 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12328 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12349 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12355 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12365 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12380 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12412 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12417 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12456 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12486 | 4 | — | 0150-a-line-of-the.js |
| layers | 12490 | 17 | — | 0150-a-line-of-the.js |
| panel | 12509 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12554 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12629 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12637 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12654 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12705 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12735 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12762 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12767 | 14 | — | 0160-examples.js |
| runStarter | 12781 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12791 | 1 | — | 0160-examples.js |
| useExample | 12933 | 4 | — | 0160-examples.js |
| openExamples | 12937 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12973 | 8 | — | 0170-catalogs.js |
| readCatalog | 12981 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13035 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13043 | 7 | — | 0170-catalogs.js |
| catName | 13091 | 1 | — | 0170-catalogs.js |
| openCatalog | 13253 | 68 | — | 0170-catalogs.js |
| localName | 13326 | 8 | — | 0170-catalogs.js |
| catalogRow | 13334 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13374 | 6 | — | 0170-catalogs.js |
| argSep | 13382 | 1 | — | 0170-catalogs.js |
| syntaxText | 13383 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13394 | 4 | — | 0170-catalogs.js |
| useItem | 13398 | 5 | — | 0170-catalogs.js |
| unitText | 13441 | 5 | — | 0170-catalogs.js |
| loadSugData | 13446 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13453 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13481 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13497 | 15 | — | 0170-catalogs.js |
| unitsIn | 13514 | 14 | — | 0170-catalogs.js |
| unitNote | 13528 | 1 | — | 0170-catalogs.js |
| conversionChips | 13563 | 13 | — | 0170-catalogs.js |
| nameChips | 13578 | 40 | — | 0170-catalogs.js |
| unitCategory | 13619 | 4 | — | 0170-catalogs.js |
| showSuggest | 13623 | 11 | — | 0170-catalogs.js |
| applySuggest | 13635 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13662 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13704 | 62 | — | 0170-catalogs.js |
| argContext | 13772 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13790 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13827 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13859 | 1 | — | 0180-plot.js |
| topParts | 13861 | 12 | — | 0180-plot.js |
| topEquals | 13874 | 9 | — | 0180-plot.js |
| polarText | 13884 | 1 | — | 0180-plot.js |
| lineItems | 13886 | 28 | — | 0180-plot.js |
| equal2dKey | 13918 | 1 | — | 0180-plot.js |
| equal2dFor | 13919 | 9 | — | 0180-plot.js |
| plotItems | 13928 | 7 | — | 0180-plot.js |
| itemDefines | 13938 | 1 | — | 0180-plot.js |
| boxKind | 13953 | 1 | — | 0180-plot.js |
| tRange | 13955 | 1 | — | 0180-plot.js |
| sampleCurve | 13957 | 28 | — | 0180-plot.js |
| marchCells | 13987 | 48 | — | 0180-plot.js |
| gridAxis | 14035 | 1 | — | 0180-plot.js |
| computeImplicit | 14037 | 50 | — | 0180-plot.js |
| implicitWindow | 14088 | 8 | — | 0180-plot.js |
| shownExpr | 14099 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14111 | 1 | — | 0190-sliders.js |
| fkLetters | 14114 | 4 | — | 0190-sliders.js |
| sliderLetters | 14118 | 10 | — | 0190-sliders.js |
| withSliders | 14129 | 4 | — | 0190-sliders.js |
| sliderOf | 14136 | 9 | — | 0190-sliders.js |
| sliderSet | 14145 | 5 | — | 0190-sliders.js |
| sliderValues | 14150 | 5 | — | 0190-sliders.js |
| sliderShown | 14155 | 1 | — | 0190-sliders.js |
| sliderBox | 14158 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14286 | 22 | — | 0190-sliders.js |
| sliderGif | 14310 | 39 | — | 0190-sliders.js |
| frameWithBand | 14350 | 12 | — | 0190-sliders.js |
| closedCurve | 14364 | 6 | — | 0190-sliders.js |
| selfCrossings | 14376 | 35 | — | 0190-sliders.js |
| crossesItself | 14411 | 40 | — | 0190-sliders.js |
| polarCover | 14460 | 42 | — | 0190-sliders.js |
| overlapShare | 14502 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14542 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14573 | 1 | — | 0190-sliders.js |
| curveValue | 14574 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14595 | 23 | — | 0190-sliders.js |
| computeCurves | 14618 | 12 | — | 0190-sliders.js |
| curvesBox | 14631 | 8 | — | 0190-sliders.js |
| drawCurves | 14639 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14659 | 10 | — | 0190-sliders.js |
| openPlot | 14669 | 213 | — | 0190-sliders.js |
| openPlotWith | 14890 | 30 | — | 0190-sliders.js |
| askEngine | 14925 | 4 | — | 0190-sliders.js |
| askNumber | 14934 | 4 | — | 0190-sliders.js |
| askText | 14940 | 1 | — | 0190-sliders.js |
| withoutC | 14944 | 8 | — | 0190-sliders.js |
| applyPending | 14953 | 45 | — | 0190-sliders.js |
| compute | 14998 | 98 | — | 0190-sliders.js |
| autoView | 15096 | 50 | — | 0190-sliders.js |
| ctlRoom | 15147 | 4 | — | 0190-sliders.js |
| withoutRoom | 15152 | 5 | — | 0190-sliders.js |
| gifRoom | 15158 | 5 | — | 0190-sliders.js |
| niceStep | 15163 | 6 | — | 0190-sliders.js |
| fmt | 15170 | 7 | — | 0190-sliders.js |
| gridValues | 15179 | 8 | — | 0190-sliders.js |
| viewOk | 15188 | 4 | — | 0190-sliders.js |
| draw | 15192 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15303 | 27 | — | 0190-sliders.js |
| shortValue | 15332 | 10 | — | 0190-sliders.js |
| zoom | 15342 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15373 | 134 | — | 0190-sliders.js |
| showPoint | 15507 | 22 | — | 0190-sliders.js |
| setItems | 15530 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15562 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15610 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15611 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15616 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15632 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15636 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15637 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15652 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15681 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15691 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15716 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15777 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15783 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15785 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15789 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15800 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15811 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15821 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15847 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15865 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15889 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15901 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15910 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15913 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15915 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15923 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15943 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15966 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15974 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15976 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15990 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16016 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16018 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16024 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16039 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16047 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16049 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16069 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16092 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16098 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16105 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16127 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16158 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16164 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16174 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16206 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16226 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16228 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16238 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16256 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16264 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16271 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16288 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16300 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16313 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16315 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16320 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16326 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16327 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16329 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16330 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16337 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16347 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16355 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16407 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16412 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16420 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16435 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16467 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16536 | 65 | — | 0230-area.js |
| syncAreaBox | 16602 | 8 | — | 0230-area.js |
| setAreaOpen | 16612 | 11 | — | 0230-area.js |
| revToggled | 16625 | 11 | — | 0230-area.js |
| revFailed | 16644 | 6 | — | 0230-area.js |
| revLit | 16650 | 1 | — | 0230-area.js |
| revTo3d | 16651 | 25 | — | 0230-area.js |
| revHint | 16678 | 13 | — | 0230-area.js |
| revReady | 16693 | 7 | — | 0230-area.js |
| buildShapes | 16704 | 27 | — | 0230-area.js |
| buildShapes2d | 16731 | 1 | — | 0230-area.js |
| drawShape2d | 16734 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16746 | 23 | — | 0230-area.js |
| areaG | 16769 | 1 | — | 0230-area.js |
| areaTyped | 16773 | 1 | — | 0230-area.js |
| areaPairChanged | 16774 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16846 | 16 | — | 0230-area.js |
| findCrossings | 16866 | 44 | — | 0230-area.js |
| crossingsOver | 16913 | 12 | — | 0230-area.js |
| niceNumber | 16927 | 14 | — | 0230-area.js |
| short | 16941 | 1 | — | 0230-area.js |
| splitRoots | 16943 | 8 | — | 0230-area.js |
| computeArea | 16954 | 12 | — | 0230-area.js |
| areaNotDrawn | 16967 | 10 | — | 0230-area.js |
| areaKey | 16978 | 4 | — | 0230-area.js |
| showAreaMode | 16982 | 7 | — | 0230-area.js |
| setAreaMode | 16989 | 11 | — | 0230-area.js |
| revealArea | 17001 | 9 | — | 0230-area.js |
| computeAreaOnly | 17011 | 95 | — | 0230-area.js |
| seriesY | 17108 | 11 | — | 0230-area.js |
| drawArea | 17119 | 88 | — | 0230-area.js |
| fmtK | 17208 | 5 | — | 0230-area.js |
| revState | 17214 | 4 | — | 0230-area.js |
| revUndoable | 17218 | 12 | — | 0230-area.js |
| revRestore | 17230 | 7 | — | 0230-area.js |
| revOpen | 17238 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17257 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17258 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17260 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17265 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17277 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17280 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17293 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17308 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17357 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17364 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17371 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17382 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17405 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17426 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17440 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17450 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17454 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17509 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17511 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17657 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17684 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17775 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17921 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17953 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17966 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17982 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17983 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17985 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17997 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18010 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18017 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18021 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18032 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18238 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18255 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18421 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18439 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18442 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18466 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18486 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18493 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18518 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18531 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18597 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18710 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18745 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18758 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18788 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18810 | 1 | — | 0260-volume.js |
| shapeTo3d | 18812 | 7 | — | 0260-volume.js |
| buildVolume3d | 18819 | 146 | — | 0260-volume.js |
| volumeAuto | 18967 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18979 | 7 | — | 0260-volume.js |
| drawSphere | 18988 | 26 | — | 0260-volume.js |
| clearVolume | 19015 | 8 | — | 0260-volume.js |
| setVolumeShade | 19025 | 15 | — | 0260-volume.js |
| solidNow | 19048 | 7 | — | 0260-volume.js |
| showSolidValues | 19055 | 17 | — | 0260-volume.js |
| solidRefresh | 19073 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19078 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19085 | 30 | — | 0260-volume.js |
| volumeSetup | 19116 | 10 | — | 0260-volume.js |
| realRegion | 19136 | 10 | — | 0260-volume.js |
| findRealRegion | 19146 | 58 | — | 0260-volume.js |
| signChanges | 19205 | 9 | — | 0260-volume.js |
| polar | 19214 | 1 | — | 0260-volume.js |
| regionExpr | 19217 | 6 | — | 0260-volume.js |
| regionNumeric | 19225 | 10 | — | 0260-volume.js |
| regionDigits | 19236 | 1 | — | 0260-volume.js |
| regionExact | 19242 | 1 | — | 0260-volume.js |
| regionIntegral | 19245 | 8 | — | 0260-volume.js |
| aboutValue | 19254 | 1 | — | 0260-volume.js |
| computeVolume | 19257 | 32 | — | 0260-volume.js |
| encOffer | 19292 | 9 | — | 0260-volume.js |
| computeSurface | 19303 | 71 | — | 0260-volume.js |
| encD | 19397 | 1 | — | 0260-volume.js |
| encGrid | 19399 | 5 | — | 0260-volume.js |
| encParts | 19405 | 22 | — | 0260-volume.js |
| encEdge | 19429 | 14 | — | 0260-volume.js |
| nearSimples | 19444 | 12 | — | 0260-volume.js |
| nearSimple | 19456 | 1 | — | 0260-volume.js |
| shiftSq | 19458 | 1 | — | 0260-volume.js |
| encValues | 19460 | 1 | — | 0260-volume.js |
| encRound | 19462 | 39 | — | 0260-volume.js |
| encRect | 19503 | 33 | — | 0260-volume.js |
| encSum | 19538 | 28 | — | 0260-volume.js |
| encNumeric | 19568 | 6 | — | 0260-volume.js |
| encText | 19575 | 12 | — | 0260-volume.js |
| encExpr | 19589 | 13 | — | 0260-volume.js |
| encIntegral | 19604 | 20 | — | 0260-volume.js |
| encRegion | 19627 | 34 | — | 0260-volume.js |
| computeEnclosed | 19662 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19752 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19753 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19766 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19778 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19799 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19801 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19901 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19974 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19991 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19991 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19993 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20001 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20016 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20024 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20030 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20065 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20075 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20087 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20171 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20177 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20186 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20265 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20267 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20276 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20301 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20332 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20398 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20418 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20431 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20442 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20443 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20449 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20507 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20508 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20508 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20509 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20510 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20511 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20512 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20549 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20563 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20564 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20570 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20594 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20603 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20638 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20645 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20648 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20655 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20673 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20680 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20708 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20715 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20720 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20721 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20911 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20924 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20974 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20982 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20998 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21032 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21050 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21051 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21058 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21064 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21076 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21081 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21096 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21115 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21136 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21186 | 10 | — | 0290-3d-plot-1.js |
| labText | 21197 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21200 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21201 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21212 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21227 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21232 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21251 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21266 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21295 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21297 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21299 | 1 | — | 0290-3d-plot-1.js |
| digits | 21301 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21311 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21315 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21322 | 29 | — | 0290-3d-plot-1.js |
| digText | 21352 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21361 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21363 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21365 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21369 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21381 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21461 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21470 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21486 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21493 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21666 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21693 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21722 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21743 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21755 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21768 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21781 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21839 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21842 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21871 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21949 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21980 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22021 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22066 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22073 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22079 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22088 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22093 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22099 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22100 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22101 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22105 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22106 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22107 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22115 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22167 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22191 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22248 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22278 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22311 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22335 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22342 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22401 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22408 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22619 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22638 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22681 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22684 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22685 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22687 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22691 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22697 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22812 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22861 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22881 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23016 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23029 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23086 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23207 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23372 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23415 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23616 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23637 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23639 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23650 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23669 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23700 | 1 | — | 0310-3d-plot-3.js |
| pp | 23702 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23705 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23712 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23722 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23729 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23767 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23807 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23815 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23822 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23852 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23854 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23861 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23878 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23892 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23967 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24082 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24152 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24181 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24234 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24259 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24318 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24330 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24582 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24586 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25373 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25386 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25407 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25438 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25658 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25659 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25661 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25670 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25671 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25673 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25676 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25677 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25683 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25694 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25695 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25708 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25741 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25755 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25775 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25798 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25822 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25842 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25859 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25864 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25870 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25884 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25885 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25902 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25928 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25939 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25963 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25976 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26003 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26546 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26552 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26556 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26557 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26558 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26564 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26583 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26641 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26645 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26651 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26659 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26672 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26877 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26934 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26937 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26940 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26941 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26942 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26968 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26975 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26987 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26996 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27016 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27039 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27045 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27049 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27068 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27106 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27150 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27184 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27186 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27187 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27193 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27195 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27207 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27220 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27232 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27243 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27262 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27275 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27297 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27304 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27316 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27321 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27366 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27394 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27409 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27457 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27705 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27730 | 14 | — | 0380-user-definitions.js |
| noteNames | 27745 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27764 | 8 | — | 0380-user-definitions.js |
| noArgument | 27773 | 1 | — | 0380-user-definitions.js |
| savedForm | 27775 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27780 | 30 | — | 0380-user-definitions.js |
| renameDef | 27814 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27825 | 5 | — | 0380-user-definitions.js |
| defsNow | 27831 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27837 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27853 | 1 | — | 0380-user-definitions.js |
| openDefs | 27854 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28009 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28017 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28036 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28064 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28074 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28075 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28084 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28095 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28105 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28149 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28170 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28182 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28195 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28208 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28209 | 28 | — | 0400-history-search-selection.js |
| selKey | 28242 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28243 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28267 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28292 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28300 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28329 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28337 | 12 | — | 0400-history-search-selection.js |
| selMore | 28349 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28422 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28427 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28439 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28440 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28456 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28465 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28495 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28509 | 7 | — | 0410-memory-keys.js |
| showMemory | 28516 | 10 | — | 0410-memory-keys.js |
| memOp | 28532 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28551 | 1 | — | 0410-memory-keys.js |
| memRecall | 28560 | 3 | — | 0410-memory-keys.js |
| memAdd | 28565 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28635 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28649 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28666 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28671 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28688 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28698 | 5 | — | 0420-what-is-new.js |
| CARDS | 28705 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28713 | 5 | — | 0420-what-is-new.js |
| closeNews | 28720 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28721 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28765 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28788 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28789 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28792 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28803 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28805 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28834 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28844 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28849 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28858 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28908 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28910 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28926 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28936 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28946 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28954 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28956 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28977 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28999 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29017 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29026 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29043 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29046 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29052 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29061 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29071 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29082 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29107 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29111 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29118 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29139 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29140 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29154 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29160 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29166 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29181 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29285 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29292 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29320 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29326 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29335 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29342 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29349 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29351 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29357 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29362 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29367 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29368 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29369 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29378 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29383 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29394 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29401 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29425 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29428 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29445 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29476 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29483 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29486 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29489 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29493 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29504 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29523 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29745 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29762 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29764 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29772 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29776 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29783 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29792 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29799 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29806 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29829 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29830 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29834 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29846 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29860 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29922 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29955 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30042 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30055 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30092 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30094 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30096 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30099 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30106 | 1 | — | 0440-everyday-calculations.js |
| grown | 30109 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30111 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30190 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30192 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30231 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30238 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30240 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30250 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30254 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30254 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30256 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30257 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30258 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30260 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30262 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30275 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30279 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30280 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30284 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30343 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30353 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30363 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30461 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30535 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30584 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30661 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30705 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30715 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30775 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30782 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30784 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30804 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30805 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30806 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30808 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30811 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30812 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30858 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30873 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30877 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30883 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30889 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30936 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30952 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30954 | 5 | — | 0460-statistics-1.js |
| statNum | 30960 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30975 | 5 | — | 0460-statistics-1.js |
| statVal | 30984 | 4 | — | 0460-statistics-1.js |
| statPlain | 30996 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31007 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31019 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31031 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31044 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31051 | 4 | — | 0460-statistics-1.js |
| statMedian | 31061 | 1 | — | 0460-statistics-1.js |
| statSum | 31065 | 5 | — | 0460-statistics-1.js |
| statOne | 31071 | 17 | — | 0460-statistics-1.js |
| allSame | 31091 | 1 | — | 0460-statistics-1.js |
| statLine | 31094 | 17 | — | 0460-statistics-1.js |
| statR2 | 31113 | 10 | — | 0460-statistics-1.js |
| statModels | 31124 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31244 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31258 | 1 | — | 0460-statistics-1.js |
| notePut | 31259 | 1 | — | 0460-statistics-1.js |
| noteSum | 31260 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31261 | 21 | — | 0460-statistics-1.js |
| slipKey | 31310 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31312 | 155 | — | 0460-statistics-1.js |
| importDecode | 31482 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31500 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31521 | 7 | — | 0460-statistics-1.js |
| importParse | 31529 | 33 | — | 0460-statistics-1.js |
| importFailText | 31562 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31575 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31590 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31666 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31690 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31696 | 2 | — | 0460-statistics-1.js |
| noteWord | 31700 | 1 | — | 0460-statistics-1.js |
| noteUses | 31702 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31716 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32405 | 9 | — | 0470-statistics-2.js |
| DISTS | 32415 | 7 | — | 0470-statistics-2.js |
| distCheck | 32424 | 7 | — | 0470-statistics-2.js |
| distPdf | 32432 | 14 | — | 0470-statistics-2.js |
| distMoments | 32467 | 7 | — | 0470-statistics-2.js |
| distRange | 32474 | 8 | — | 0470-statistics-2.js |
| distExpr | 32488 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32505 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32548 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32576 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32592 | 8 | — | 0470-statistics-2.js |
| tickNum | 32600 | 1 | — | 0470-statistics-2.js |
| binStep | 32604 | 10 | — | 0470-statistics-2.js |
| statPoly | 32615 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32636 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32638 | 1 | — | 0470-statistics-2.js |
| statsNow | 32644 | 1 | — | 0470-statistics-2.js |
| statsWith | 32651 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32663 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32686 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32700 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33451 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33457 | 5 | — | 0470-statistics-2.js |
| unitKind | 33472 | 1 | — | 0470-statistics-2.js |
| convUnits | 33475 | 1 | — | 0470-statistics-2.js |
| unitShort | 33477 | 1 | — | 0470-statistics-2.js |
| unitName | 33479 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33481 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33482 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33484 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33486 | 4 | — | 0470-statistics-2.js |
| plainText | 33496 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33498 | 6 | — | 0470-statistics-2.js |
| currencySign | 33505 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33512 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33514 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33517 | 1 | — | 0470-statistics-2.js |
| unitParts | 33519 | 12 | — | 0470-statistics-2.js |
| unitWords | 33532 | 1 | — | 0470-statistics-2.js |
| unitFind | 33534 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33556 | 33 | — | 0470-statistics-2.js |
| openConverter | 33591 | 5 | — | 0470-statistics-2.js |
| convertPane | 33603 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33610 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34071 | 1 | — | 0480-tools-1.js |
| toolMatches | 34072 | 6 | — | 0480-tools-1.js |
| toolTexts | 34083 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34096 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34105 | 4 | — | 0480-tools-1.js |
| toolMoment | 34114 | 1 | — | 0480-tools-1.js |
| toolCopy | 34115 | 1 | — | 0480-tools-1.js |
| toolKeep | 34116 | 1 | — | 0480-tools-1.js |
| toolMemo | 34118 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34119 | 1 | — | 0480-tools-1.js |
| itApi | 34120 | 8 | — | 0480-tools-1.js |
| loadCAD | 34129 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34135 | 4 | — | 0480-tools-1.js |
| cadApi | 34139 | 12 | — | 0480-tools-1.js |
| openCAD | 34151 | 4 | — | 0480-tools-1.js |
| pickCad | 34157 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34182 | 8 | — | 0480-tools-1.js |
| cadArrived | 34190 | 26 | — | 0480-tools-1.js |
| loadAR | 34217 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34220 | 4 | — | 0480-tools-1.js |
| arApi | 34226 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34233 | 3 | — | 0480-tools-1.js |
| loadTech | 34239 | 4 | — | 0480-tools-1.js |
| jsonOf | 34243 | 1 | — | 0480-tools-1.js |
| techApi | 34244 | 23 | — | 0480-tools-1.js |
| openTech | 34267 | 3 | — | 0480-tools-1.js |
| openToolLine | 34271 | 1 | — | 0480-tools-1.js |
| itKindOf | 34276 | 17 | — | 0480-tools-1.js |
| itWork | 34293 | 4 | — | 0480-tools-1.js |
| itPreview | 34298 | 8 | — | 0480-tools-1.js |
| itCommit | 34307 | 13 | — | 0480-tools-1.js |
| updateItBand | 34323 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34339 | 3 | — | 0480-tools-1.js |
| useTool | 34342 | 11 | — | 0480-tools-1.js |
| toolRow | 34353 | 5 | — | 0480-tools-1.js |
| openTools | 34358 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34424 | 2 | — | 0480-tools-1.js |
| PV | 34427 | 23 | — | 0480-tools-1.js |
| PHYS | 34452 | 146 | — | 0480-tools-1.js |
| sigDigits | 34599 | 8 | — | 0480-tools-1.js |
| sigRound | 34611 | 16 | — | 0480-tools-1.js |
| unitShow | 34628 | 1 | — | 0480-tools-1.js |
| supNum | 34629 | 1 | — | 0480-tools-1.js |
| unitDim | 34632 | 8 | — | 0480-tools-1.js |
| closedExpr | 34643 | 1 | — | 0480-tools-1.js |
| physValue | 34644 | 16 | — | 0480-tools-1.js |
| physParse | 34661 | 6 | — | 0480-tools-1.js |
| physAsk | 34680 | 1 | — | 0480-tools-1.js |
| physGate | 34682 | 21 | — | 0480-tools-1.js |
| physSolve | 34703 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34755 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34952 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34953 | 1 | — | 0480-tools-1.js |
| prRng | 34956 | 5 | — | 0480-tools-1.js |
| prGcd | 34961 | 1 | — | 0480-tools-1.js |
| prQ | 34962 | 1 | — | 0480-tools-1.js |
| prQtext | 34963 | 1 | — | 0480-tools-1.js |
| prPoly | 34966 | 9 | — | 0480-tools-1.js |
| prMake | 34976 | 75 | — | 0480-tools-1.js |
| prSteps | 35052 | 1 | — | 0480-tools-1.js |
| prAsk | 35053 | 6 | — | 0480-tools-1.js |
| prAnswer | 35060 | 8 | — | 0480-tools-1.js |
| prParts | 35069 | 7 | — | 0480-tools-1.js |
| prJudge | 35077 | 23 | — | 0480-tools-1.js |
| prHint | 35101 | 11 | — | 0480-tools-1.js |
| prRedo | 35112 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35113 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35114 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35118 | 2 | — | 0480-tools-1.js |
| prIsIT | 35120 | 1 | — | 0480-tools-1.js |
| prSub | 35121 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35122 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35123 | 76 | — | 0480-tools-1.js |
| prAskIT | 35199 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35225 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35237 | 18 | — | 0480-tools-1.js |
| prHintIT | 35256 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35284 | 32 | — | 0480-tools-1.js |
| itGoName | 35432 | 6 | — | 0490-tools-2.js |
| itGo | 35438 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35443 | 23 | — | 0490-tools-2.js |
| openITIndex | 35466 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35480 | 13 | — | 0490-tools-2.js |
| prPrint | 35493 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35503 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35613 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35697 | 1 | — | 0490-tools-2.js |
| cardOf | 35706 | 1 | — | 0490-tools-2.js |
| levelName | 35707 | 1 | — | 0490-tools-2.js |
| openLearn | 35708 | 30 | — | 0490-tools-2.js |
| cardGraph | 35739 | 37 | — | 0490-tools-2.js |
| cardExample | 35780 | 18 | — | 0490-tools-2.js |
| cardSection | 35798 | 1 | — | 0490-tools-2.js |
| symLearned | 35815 | 1 | — | 0490-tools-2.js |
| symDictInto | 35816 | 25 | — | 0490-tools-2.js |
| symExample | 35845 | 7 | — | 0490-tools-2.js |
| symSlider | 35853 | 28 | — | 0490-tools-2.js |
| openSymCard | 35882 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35909 | 33 | — | 0490-tools-2.js |
| openCard | 35943 | 34 | — | 0490-tools-2.js |
| autoArgs | 35978 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35979 | 27 | — | 0490-tools-2.js |
| keyWhere | 36010 | 8 | — | 0490-tools-2.js |
| howShown | 36018 | 1 | — | 0490-tools-2.js |
| howGo | 36019 | 1 | — | 0490-tools-2.js |
| howRow | 36020 | 9 | — | 0490-tools-2.js |
| cardForLine | 36030 | 24 | — | 0490-tools-2.js |
| cardKeys | 36055 | 1 | — | 0490-tools-2.js |
| cardHow | 36060 | 7 | — | 0490-tools-2.js |
| lsE | 36068 | 1 | — | 0490-tools-2.js |
| lsS | 36069 | 1 | — | 0490-tools-2.js |
| ownText | 36071 | 1 | — | 0490-tools-2.js |
| lessonFill | 36082 | 10 | — | 0490-tools-2.js |
| prHow | 36094 | 1 | — | 0490-tools-2.js |
| unitSheet | 36097 | 10 | — | 0490-tools-2.js |
| newestLine | 36110 | 1 | — | 0490-tools-2.js |
| openToolId | 36111 | 1 | — | 0490-tools-2.js |
| open3dTry | 36112 | 7 | — | 0490-tools-2.js |
| needLine | 36119 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36120 | 36 | — | 0490-tools-2.js |
| openAppCard | 36156 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36175 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36180 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36188 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36200 | 8 | — | 0500-lists.js |
| openLists | 36208 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36232 | 2 | — | 0510-result-actions.js |
| copyActs | 36234 | 1 | — | 0510-result-actions.js |
| valueSheet | 36235 | 6 | — | 0510-result-actions.js |
| resultSheet | 36249 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36262 | 7 | — | 0510-result-actions.js |
| keepResult | 36277 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36287 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36463 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36671 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36713 | 1 | — | 0520-settings.js |
| updateChips | 36714 | 12 | — | 0520-settings.js |
| fitBar | 36734 | 6 | — | 0520-settings.js |
| fitEntry | 36759 | 27 | — | 0520-settings.js |
| fieldInSight | 36788 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36798 | 10 | — | 0520-settings.js |
| precisionOther | 36809 | 6 | — | 0520-settings.js |
| cycle | 36815 | 7 | — | 0520-settings.js |
| quickNow | 36826 | 1 | — | 0520-settings.js |
| quickSheet | 36827 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36849 | 6 | — | 0520-settings.js |
| saveSettings | 36860 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36878 | 5 | — | 0530-about.js |
| shareApp | 36884 | 6 | — | 0530-about.js |
| sendFeedback | 36892 | 9 | — | 0530-about.js |
| openAbout | 36901 | 51 | — | 0530-about.js |
| loadLicenses | 36953 | 10 | — | 0530-about.js |
| openLicenses | 36963 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36992 | 1 | — | 0540-pro.js |
| proPrompt | 36998 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37035 | 5 | — | 0540-pro.js |
| openTerms | 37043 | 1 | — | 0540-pro.js |
| cautionLine | 37049 | 4 | — | 0540-pro.js |
| joinSentences | 37054 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37059 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37071 | 1 | — | 0540-pro.js |
| PRO_LINE | 37073 | 24 | — | 0540-pro.js |
| PRO_INFO | 37098 | 32 | — | 0540-pro.js |
| proFeatures | 37134 | 7 | — | 0540-pro.js |
| proIco | 37164 | 6 | — | 0540-pro.js |
| freeFeatures | 37171 | 6 | — | 0540-pro.js |
| openPro | 37177 | 7 | — | 0540-pro.js |
| proStrip | 37188 | 18 | — | 0540-pro.js |
| fillPro | 37206 | 78 | — | 0540-pro.js |
| buyPro | 37284 | 4 | — | 0540-pro.js |
| restorePro | 37288 | 5 | — | 0540-pro.js |
| proChanged | 37294 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37310 | 30 | — | 0550-export.js |
| plainNumber | 37345 | 4 | — | 0550-export.js |
| clearHistImport | 37357 | 4 | histImport | 0550-export.js |
| importHistory | 37361 | 6 | histImport | 0550-export.js |
| csvContext | 37382 | 6 | — | 0550-export.js |
| readContext | 37388 | 13 | — | 0550-export.js |
| mapSnapshot | 37401 | 1 | — | 0550-export.js |
| fitFormOk | 37406 | 1 | — | 0550-export.js |
| histArith | 37407 | 1 | — | 0550-export.js |
| histValueOk | 37408 | 1 | — | 0550-export.js |
| saysExact | 37411 | 1 | — | 0550-export.js |
| keptValueOk | 37412 | 1 | — | 0550-export.js |
| histDec | 37420 | 1 | — | 0550-export.js |
| histKindCell | 37428 | 1 | — | 0550-export.js |
| histValueCell | 37436 | 1 | — | 0550-export.js |
| histSolFits | 37439 | 9 | — | 0550-export.js |
| histValueFits | 37451 | 21 | — | 0550-export.js |
| histToolFromFile | 37476 | 15 | — | 0550-export.js |
| exprForm | 37495 | 1 | — | 0550-export.js |
| histKeyExpr | 37496 | 1 | — | 0550-export.js |
| histFromComma | 37498 | 7 | — | 0550-export.js |
| histFromFile | 37509 | 6 | — | 0550-export.js |
| histExprFromFile | 37518 | 4 | — | 0550-export.js |
| histMinute | 37524 | 1 | — | 0550-export.js |
| histFileSame | 37537 | 23 | — | 0550-export.js |
| histAnswerKey | 37563 | 6 | — | 0550-export.js |
| histSameLine | 37572 | 2 | — | 0550-export.js |
| renumberRead | 37578 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37593 | 6 | — | 0550-export.js |
| parseHistoryFile | 37600 | 94 | — | 0550-export.js |
| histCsvKey | 37719 | 1 | — | 0550-export.js |
| readHistoryFile | 37728 | 85 | histPinned | 0550-export.js |
| historyFileText | 37817 | 1 | — | 0550-export.js |
| exportHistory | 37820 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37844 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37849 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37857 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37867 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37873 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37882 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37900 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37930 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37953 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37965 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37976 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38014 | 7 | — | 0570-back-pause.js |
| resetKeys | 38025 | 5 | — | 0570-back-pause.js |
| resetSheet | 38030 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38055 | 12 | — | 0570-back-pause.js |
| undoReady | 38069 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38073 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38075 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38078 | 7 | — | 0570-back-pause.js |
| resetAll | 38085 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38115 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38124 | 23 | — | 0570-back-pause.js |
| defsOf | 38147 | 1 | — | 0570-back-pause.js |
| namesGone | 38149 | 10 | — | 0570-back-pause.js |
| putBackLater | 38162 | 7 | — | 0570-back-pause.js |
| lostSheet | 38171 | 10 | — | 0570-back-pause.js |
| resetUndo | 38181 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38242 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38251 | 4 | — | 0570-back-pause.js |
| plainObj | 38255 | 1 | — | 0570-back-pause.js |
| keptInner | 38257 | 1 | — | 0570-back-pause.js |
| nameOk | 38259 | 1 | — | 0570-back-pause.js |
| textOk | 38260 | 1 | — | 0570-back-pause.js |
| defVarOk | 38261 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38262 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38265 | 2 | — | 0570-back-pause.js |
| backupValue | 38268 | 57 | — | 0570-back-pause.js |
| backupCheck | 38328 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38377 | 4 | — | 0570-back-pause.js |
| utf8Size | 38402 | 10 | — | 0570-back-pause.js |
| megabytes | 38412 | 1 | — | 0570-back-pause.js |
| groupedInt | 38413 | 1 | — | 0570-back-pause.js |
| backupOver | 38415 | 35 | — | 0570-back-pause.js |
| backupData | 38451 | 24 | — | 0570-back-pause.js |
| backupExport | 38475 | 31 | — | 0570-back-pause.js |
| backupSaved | 38507 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38521 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38539 | 13 | — | 0570-back-pause.js |
| backupArrived | 38553 | 7 | — | 0570-back-pause.js |
| backupSheet | 38561 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38591 | 1 | — | 0570-back-pause.js |
| defineEach | 38593 | 13 | — | 0570-back-pause.js |
| backupApply | 38606 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38657 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38658 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38691 | 3 | — | 0580-boot.js |
| activeSkin | 38694 | 1 | — | 0580-boot.js |
| skinFace | 38696 | 6 | — | 0580-boot.js |
| openSettingAt | 38703 | 8 | — | 0580-boot.js |
| openThemes | 38712 | 5 | — | 0580-boot.js |
| closeSkinTip | 38722 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38723 | 21 | skinTip | 0580-boot.js |
| tellBars | 38747 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38757 | 7 | — | 0580-boot.js |
| addKeyHint | 38765 | 4 | — | 0580-boot.js |
| syncKeyHints | 38769 | 6 | — | 0580-boot.js |
| fitKeyHints | 38777 | 13 | — | 0580-boot.js |
| applyTheme | 38791 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38822 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38847 | 19 | — | 0580-boot.js |
| chooseLanguage | 38869 | 5 | — | 0580-boot.js |
| langAutoLabel | 38875 | 5 | — | 0580-boot.js |
| langAutoNote | 38880 | 1 | — | 0580-boot.js |
| setLanguage | 38881 | 25 | — | 0580-boot.js |
| boot | 38930 | 29 | — | 0580-boot.js |
| startupMark | 38964 | 8 | — | 0580-boot.js |
| startEngine | 38972 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
